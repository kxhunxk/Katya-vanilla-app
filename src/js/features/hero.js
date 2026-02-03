import APIService from '../api/api-service.js';

const quoteOfTheDay = document.querySelector('.js-quote');

const apiService = new APIService();

quote();

async function quote() {
  const quoteData = JSON.parse(localStorage.getItem('quoteDay'));
  const currentDate = new Date();
  const newData = currentDate.toISOString().split('T')[0];

  if (quoteData?.currentDate === newData) {
    displayQuote(quoteData.data);
    return;
  }

  try {
    const data = await apiService.getQuote();
    const combinedData = {
      data: data,
      currentDate: newData,
    };

    localStorage.setItem('quoteDay', JSON.stringify(combinedData));
    displayQuote(data);
  } catch (error) {
    console.log(error);
  }
}

function displayQuote({ author, quote }) {
  quoteOfTheDay.innerHTML = `
  <p class="quote__text">${quote}</p>
  <h4 class="quote__author">${author}</h4>
    `;
}

import iziToast from 'izitoast';

const IziToastSettings = {
  timeout: 3000,
  close: false,
  closeOnClick: true,
  icon: null,
  position: 'topRight',
  transitionIn: 'fadeInDown',
  transitionOut: 'fadeOutUp',
};

export class Messages {
  static success(message) {
    iziToast.success({
      title: 'OK',
      titleColor: 'green',
      message: message,
      messageColor: 'green',

      progressBarColor: 'green',
      ...IziToastSettings,
    });
  }
  static error(message) {
    iziToast.error({
      title: 'Error',
      titleColor: 'red',
      message: message,
      messageColor: 'red',
      progressBarColor: 'red',
      ...IziToastSettings,
    });
  }
  static warning(message) {
    iziToast.warning({
      title: 'Caution',
      message: message,
      titleColor: 'red',
      messageColor: 'red',
      progressBarColor: 'red',
      ...IziToastSettings,
    });
  }
}

let svg = document.getElementById('mySVG');

svg.style.transform = 'scale(1)';
svg.style.fill = 'var(--color-black)';

