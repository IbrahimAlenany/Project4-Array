'use strict';

// BANKIST APP

// Data
const account1 = {
  owner: 'Ibrahim Alenany',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2025-09-10T17:01:17.194Z',
    '2025-09-11T23:36:17.929Z',
    '2020-07-12T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'ar-EG', 
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const formatMovementDate = function(date,locale) {

  const calcDaysPassed = (date1,date2) =>
    Math.round(Math.abs(date2-date1) / (1000 * 60 * 60 * 24));

  const daysPassed = calcDaysPassed(new Date(),date);

  if(daysPassed === 0) return 'Today';
  if(daysPassed === 1) return 'Yesterday'
  if(daysPassed <= 7) return `${daysPassed} days ago`

  else {
    return new Intl.DateTimeFormat(locale).format(date);
  }
}

const formatCur = function(value,locale,currency) {
  return new Intl.NumberFormat(locale,{
    style : 'currency',
    currency : currency,
  }).format(value);
}



//Display the Movements
const displayMovements = function(acc , sort = false) {
  containerMovements.innerHTML = '';

  const combinedMovsDates = acc.movements.map((mov, i) => 
  (
    {
      movement : mov,
      movementDate : acc.movementsDates[i],
    }
  ));

  if(sort) combinedMovsDates.sort((a,b) => a.movement - b.movement)

combinedMovsDates.forEach(function(obj,i) {
const {movement, movementDate} = obj;

const date = new Date(movementDate);
const displayDate = formatMovementDate(date,acc.locale);

  const type = movement > 0 ? 'deposit' : 'withdrawal' ;
  
  const formattedMov = formatCur(movement,acc.locale,acc.currency);

  const html = `<div class="movements__row">
                  <div class="movements__type movements__type--${type}">
                  ${i+1} ${type}
                  </div>
                  <div class="movements__date">${displayDate}</div>
                  <div class="movements__value">${formattedMov}</div>
              </div>`;

containerMovements.insertAdjacentHTML('afterbegin', html);
})};

//calc and display the balance
const calcAndDisplayBalance =function(accs){

accs.balance = accs.movements.reduce((acc,mov) => acc + mov,0);

labelBalance.textContent = formatCur(accs.balance,accs.locale,accs.currency);
}

//calc display summary
const calcDisplaySummary = function (accs) {
  const inCome = accs.movements
  .filter(mov => mov > 0)
  .reduce((acc,mov) => acc + mov,0);
  labelSumIn.textContent = formatCur(inCome,accs.locale,accs.currency);

  const outCome = accs.movements
  .filter(mov => mov <0)
  .reduce((acc,mov) => acc + mov,0);
  labelSumOut.textContent = formatCur(outCome,accs.locale,accs.currency);

  const interest = accs.movements
  .filter(mov => mov > 0)
  .map(deposit => deposit * accs.interestRate / 100)
  .filter(int => int >= 1)
  .reduce((acc,int) => acc + int,0);
  labelSumInterest.textContent = formatCur(interest,accs.locale,accs.currency);
  };

  //create user names
  const createUserName = function(accs) {
    accs.forEach(function(acc) {
      acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0]).join('');
    })};
    createUserName(accounts);

  //UI
  const updateUI = function (acc) {
    //Display Movements
    displayMovements(acc);

    //Display balance
    calcAndDisplayBalance(acc);

    //Display Summary
    calcDisplaySummary(acc);
  }
  
  const startLogOutTimer = function () {
    let time = 120;
    
    const tick = function () {
      const min = String(Math.trunc(time / 60)).padStart(2,0);
      const sec = String(time % 60).padStart(2,0);
      //In each call, print the remaining time to UI
      labelTimer.textContent = `${min}:${sec}`;

      //when 0 seconds. stop timers and log out
    if(time === 0){
      clearInterval(timer);
      
      labelWelcome.textContent = 'Log in to get started';

      containerApp.style.opacity = 0;
    }

    //Decrese it
      time--;
    }
    
    //call timer in every second
    tick();
    const timer = setInterval(tick,1000)
    
    return timer;
  }

//Event Handeler
let currentAccount,timer;

btnLogin.addEventListener('click' , function (e) {
  e.preventDefault();

  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value
  );
  console.log(currentAccount);
  if(currentAccount?.pin === +inputLoginPin.value)
  {
    //Display UI and message
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner.split(' ')[0]}`;
    containerApp.style.opacity = 1;

    //Create current date
    const now = new Date();
    const option = {
      hour : 'numeric',
      minute : 'numeric',
      day : '2-digit',
      month : 'long',
      year : 'numeric',
    }
    labelDate.textContent = new Intl.DateTimeFormat(currentAccount.locale,option).format(now);

    //clear input fields
    inputLoginPin.value = inputLoginUsername.value = '';
    inputLoginPin.blur();

    //Timer
    if(timer) clearInterval(timer);

    timer = startLogOutTimer();

    updateUI(currentAccount);
    
  }
});

btnTransfer.addEventListener('click' , function (e) {
  e.preventDefault();
  const amount = +inputTransferAmount.value;
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  if(amount > 0 
    && receiverAcc 
    && currentAccount.balance >= amount 
    && receiverAcc?.username != currentAccount.username){

      currentAccount.movements.push(-amount);
      receiverAcc.movements.push(amount);

      //Create transfer date
      currentAccount.movementsDates.push(new Date().toISOString());
      receiverAcc.movementsDates.push(new Date().toISOString());
      
      //Update UI
      updateUI(currentAccount);

      inputTransferAmount.value = inputTransferTo.value = '';
    
      //Reset Timer
      clearInterval(timer);

      timer = startLogOutTimer();
}});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Math.floor(+inputLoanAmount.value);
  
  if(amount > 0 
    && currentAccount.movements.some(
      mov => mov >= amount/10
    )){
      //ADD loan
      currentAccount.movements.push(amount);
      
      //Create loan date
      currentAccount.movementsDates.push(new Date().toISOString());

      //Update UI
      updateUI(currentAccount);

      inputLoanAmount.value = '';
    }
  
    //Reset Timer
      clearInterval(timer);

      timer = startLogOutTimer();
})

btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  if(inputCloseUsername.value === currentAccount.username 
    && +inputClosePin.value === currentAccount.pin)
    {
      const index = accounts.findIndex(
        acc => acc.username === currentAccount.username
      );

      //delete account
      accounts.splice(index,1);

      //hide UI
      containerApp.style.opacity = 0;
    }
})
let sorted = false;
btnSort.addEventListener('click' , function(e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
})

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


