
      let score = JSON.parse(localStorage.getItem('score'));

      if(!score){
        score = {
          wins: 0,
          losses: 0,
          ties: 0 
        };
      }

      updateScoreElement();
    

      function playGame(playerMove){
          const comuputerMove = pickComputerMove();
          
        let result = '';

        if(playerMove === 'Scissors'){
            if(comuputerMove === 'rock'){
            result = 'You lose.';
          } else if (comuputerMove === 'Paper') {
          result = 'You win.';
          } else if (comuputerMove === 'Scissors'){
            result = 'Tie.';
          } 
        } else if (playerMove === 'rock'){
           if(comuputerMove === 'rock'){
          result = 'Tie.';
        } else if (comuputerMove === 'Paper') {
        result = 'You lose.';
        } else if (comuputerMove === 'Scissors'){
          result = 'You win.';
        }

        }else if (playerMove === 'Paper'){
            if(comuputerMove === 'rock'){
            result = 'You win.';
          } else if (comuputerMove === 'Paper') {
          result = 'Tie.';
          } else if (comuputerMove === 'Scissors'){
            result = 'You lose.';
          }
        }

        if (result === 'You win.') {
          score.wins += 1;
        } else if (result === 'You lose.') {
          score.losses += 1;
        } else if (result === 'Tie.') {
          score.ties += 1;
        }

        localStorage.setItem('score' , JSON.stringify(score));

        document.querySelector('.js-result').innerHTML = result;

        document.querySelector('.js-move').innerHTML = `You
        <img src = "images/${playerMove}-emoji.png" class="move-icon">
        <img src = "images/${comuputerMove}-emoji.png" class = "move-icon">
        Computer`
       updateScoreElement();

      }

      function updateScoreElement () {
          document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
        
      }
    
    
      function pickComputerMove() {
          const randomNumber = Math.random();

        let comuputerMove = '';

        if(randomNumber >= 0 && randomNumber< 1/3) {
          comuputerMove = 'rock';
        } else if (randomNumber >= 1/3 && randomNumber < 2/3){
          comuputerMove = 'Paper';
        } else if (randomNumber >= 2/3 && randomNumber < 1) {
          comuputerMove = 'Scissors';
        }

        return comuputerMove;

        }


        let isAutoplaying = false;
        let intervalId;
        function autoplay() {
          if(!isAutoplaying){
             intervalId = setInterval(function() {
            const playerMove = pickComputerMove();
            playGame(playerMove);
          },1000);
          isAutoplaying = true;
          } else {
            clearInterval(intervalId);
            isAutoplaying = false;
          } 
        }