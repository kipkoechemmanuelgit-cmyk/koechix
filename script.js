let balance = 5;

function mineCoin() {
  let progress = document.getElementById('mineProgress');
  progress.value = 0;
  let interval = setInterval(() => {
    if (progress.value < 100) {
      progress.value += 10;
    } else {
      clearInterval(interval);
      balance++;
      document.getElementById('balance').innerText = balance;
      alert('You mined 1 Koem Coin!');
    }
  }, 300);
}

function sendCoin() {
  let recipient = document.getElementById('recipient').value;
  let amount = parseInt(document.getElementById('amount').value);
  if (recipient && amount > 0 && amount <= balance) {
    balance -= amount;
    document.getElementById('balance').innerText = balance;
    alert(`Sent ${amount} Koem Coins to ${recipient}`);
  } else {
    alert('Invalid transaction');
  }
}

function addBot() {
  let newBot = document.getElementById('newBot').value;
  if (newBot) {
    let li = document.createElement('li');
    li.innerHTML = `🤖 ${newBot} – <a href="https://heroku.com/deploy" target="_blank">Deploy</a>`;
    document.getElementById('botList').appendChild(li);
    document.getElementById('newBot').value = '';
  }
}