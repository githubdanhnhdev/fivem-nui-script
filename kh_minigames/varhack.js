// -- Eye Minigames
// -- Copyright (C) 2024 Glitch
// -- 
// -- This program is free software: you can redistribute it and/or modify
// -- it under the terms of the GNU General Public License as published by
// -- the Free Software Foundation, either version 3 of the License, or
// -- (at your option) any later version.
// -- 
// -- This program is distributed in the hope that it will be useful,
// -- but WITHOUT ANY WARRANTY; without even the implied warranty of
// -- MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// -- GNU General Public License for more details.
// -- 
// -- You should have received a copy of the GNU General Public License
// -- along with this program. If not, see <https://www.gnu.org/licenses/>.

const varHackState = {
    config: {
        blocks: 5,
        speed: 5
    },
    order: 1,
    gameStarted: false,
    gamePlaying: false,
    active: false,
    timerInterval: null,
    introTimeout: null,
    playTimeout: null
};

function startVarHack(config = {}) {
    console.log('Initializing VAR hack UI');
    
    if (varHackState.timerInterval) {
        clearInterval(varHackState.timerInterval);
        varHackState.timerInterval = null;
    }
    
    varHackState.config = { ...varHackState.config, ...config };
    
    varHackState.order = 1;
    varHackState.gameStarted = false;
    varHackState.gamePlaying = false;
    varHackState.active = true;
    
    $('#var-hack-container').show();
    
    $('.var-groups').empty().hide();
    $('.var-splash').show();
    
    $('#var-message').text('Ghi nhớ mẫu');
    $('.var-timer-progress').css('width', '100%');
    $('#var-timer').text(varHackState.config.speed.toFixed(1));
    
    console.log('Splash screen shown, waiting 3 seconds...');
    
    varHackState.introTimeout = setTimeout(() => {
        varHackState.introTimeout = null;
        console.log('Initializing game elements...');
        $('.var-splash').fadeOut(400, () => {
            if (!varHackState.active) return;
            initializeGame();
            $('.var-groups').fadeIn(400);
        });
    }, 3000);
}

function initializeGame() {
    console.log('Game initialization started');
    varHackState.order = 1;
    varHackState.gameStarted = true;
    varHackState.gamePlaying = false;
    
    $('.var-groups').removeClass('hidden plain').empty();
    console.log('Groups container cleared and shown');
    
    let numbers = Array.from({length: varHackState.config.blocks}, (_, i) => i + 1);
    shuffle(numbers);
    console.log('Generated numbers:', numbers);
    
    const movingGroups = [];

    numbers.forEach(num => {
        const startTop = random(50, 300);
        const startLeft = random(50, 500);
        const group = $('<div>')
            .addClass('var-group')
            .attr('data-number', num)
            .text(num)
            .css({
                position: 'absolute',
                top: '0px',
                left: '0px',
                width: '80px',
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: '1'
            })
            .on('click', handleClick);

        group[0].style.setProperty('--var-x', `${startLeft}px`);
        group[0].style.setProperty('--var-y', `${startTop}px`);
        
        console.log(`Creating square for number ${num}`);
        $('.var-groups').append(group);
        movingGroups.push(group);
    });

    requestAnimationFrame(() => movingGroups.forEach(moveSquare));
    
    console.log('Game elements created, starting timer...');
    startTimer();
}

function moveSquare(element) {
    const node = element[0];

    function moveToNextPosition() {
        if (!varHackState.active || !node.isConnected) return;

        const newTop = random(50, 300);
        const newLeft = random(50, 500);
        const duration = random(1000, 4000);

        node.style.setProperty('--var-move-duration', `${duration}ms`);
        node.style.setProperty('--var-x', `${newLeft}px`);
        node.style.setProperty('--var-y', `${newTop}px`);
    }

    element.on('transitionend.varHackMove', event => {
        if (event.originalEvent.propertyName === 'transform') moveToNextPosition();
    });

    console.log('Starting movement animation for square:', $(element).text());
    moveToNextPosition();
}

function handleClick(e) {
    if (!varHackState.gamePlaying) return;
    
    const clicked = parseInt($(e.target).data('number'));
    
    if (clicked === varHackState.order) {
        $(e.target).addClass('good');
        playSoundSafe('sound-buttonPress');
        varHackState.order++;
        
        if (varHackState.order > varHackState.config.blocks) {
            gameWon();
        }
    } else {
        $(e.target).addClass('bad');
        gameLost();
    }
}

function gameWon() {
    varHackState.gameStarted = false;
    varHackState.gamePlaying = false;
    
    $('#var-message').text('Thành công!');
    
    if (varHackState.timerInterval) {
        clearInterval(varHackState.timerInterval);
        varHackState.timerInterval = null;
    }
    
    setTimeout(() => {
        $.post(`https://${'kh_minigames'}/varHackResult`, JSON.stringify({ 
            success: true
        }));
        resetGame();
        $('#var-hack-container').fadeOut();
    }, 0);
}

function gameLost() {
    varHackState.gameStarted = false;
    varHackState.gamePlaying = false;
    
    $('#var-message').text('Thất bại!');
    
    if (varHackState.timerInterval) {
        clearInterval(varHackState.timerInterval);
        varHackState.timerInterval = null;
    }
    
    setTimeout(() => {
        $.post(`https://${'kh_minigames'}/varHackResult`, JSON.stringify({ 
            success: false
        }));
        resetGame();
        $('#var-hack-container').fadeOut();
    }, 0);
}

function startTimer() {
    console.log('Starting timer sequence');

    varHackState.playTimeout = setTimeout(() => {
        varHackState.playTimeout = null;
        if (!varHackState.gameStarted) return;
        console.log('Starting gameplay phase...');
        $('.var-groups').addClass('playing plain');
        varHackState.gamePlaying = true;
        $('#var-message').text('Nhấp các số theo đúng thứ tự!');
        
        let timeLeft = varHackState.config.speed;
        updateTimer(timeLeft);
        
        varHackState.timerInterval = setInterval(() => {
            timeLeft -= 0.1;
            if (timeLeft <= 0) {
                clearInterval(varHackState.timerInterval);
                if (varHackState.gameStarted) {
                    gameLost();
                }
                return;
            }
            updateTimer(timeLeft);
        }, 100);
    }, 4000);
}

function updateTimer(time) {
    const width = (time / varHackState.config.speed) * 100;
    $('.var-timer-progress').css('width', `${width}%`);
    $('#var-timer').text(Math.max(0, time).toFixed(1));
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

window.addEventListener('message', (event) => {
    console.log('Received NUI message:', event.data);
    
    if (event.data.action === 'startVarHack') {
        console.log('Starting VAR hack with config:', event.data.config);
        startVarHack(event.data.config);
    } else if (event.data.action === 'endVarHack' || event.data.action === 'forceClose') {
        console.log('Forced close of VAR hack:', event.data);
        resetGame();
        $('#var-hack-container').hide();
    }
});

function resetGame() {
    if (varHackState.timerInterval) {
        clearInterval(varHackState.timerInterval);
        varHackState.timerInterval = null;
    }
    if (varHackState.introTimeout) {
        clearTimeout(varHackState.introTimeout);
        varHackState.introTimeout = null;
    }
    if (varHackState.playTimeout) {
        clearTimeout(varHackState.playTimeout);
        varHackState.playTimeout = null;
    }

    varHackState.order = 1;
    varHackState.gameStarted = false;
    varHackState.gamePlaying = false;
    varHackState.active = false;

    $('.var-splash').stop(true, true);
    $('.var-groups').stop(true, true).empty();
    $('.var-groups').removeClass('playing plain');
    $('.var-group').stop(true, true).removeClass('good bad');
    
    $('#var-message').text('Ghi nhớ mẫu');
    $('.var-timer-progress').css('width', '100%');
    $('#var-timer').text(varHackState.config.speed.toFixed(1));
}
