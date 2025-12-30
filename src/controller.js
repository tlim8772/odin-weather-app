import { getWeatherData } from "./api.js";

const searchInput = document.querySelector('.search-bar > input');
const searchButton = document.querySelector('.search-bar > button');

const container = document.body.children[1];

const mainPage = document.querySelector('.main-page');
const title = document.querySelector('.title');
const description = document.querySelector('.description');
const temp = document.querySelector('.temp');
const rain = document.querySelector('.rain');
const uv = document.querySelector('.uv');
const windspeed = document.querySelector('.windspeed');
const sunrise = document.querySelector('.sunrise');
const sunset = document.querySelector('.sunset');

const carousel = document.querySelector('.carousel-nav');
const leftArrow = document.querySelector('.carousel-nav > .left-arrow');
const rightArrow = document.querySelector('.carousel-nav > .right-arrow');
const dot = document.querySelector('.carousel-nav > .dot');

const loading = document.querySelector('.loading');
const error = document.querySelector('.error');

searchButton.addEventListener('click', searchButtonFunc);

let addr = null;
let dayDatas = null;
let idx = 0;

function createCarouselNav(numElems) {
    const newCarousel = carousel.cloneNode(true);
    const newLeftArrow = leftArrow.cloneNode(true);
    const newRightArrow = rightArrow.cloneNode(true);
    const newDots = Array(numElems).fill(1).map(() => dot.cloneNode(true));

    newCarousel.innerHTML = '';
    newCarousel.append(newLeftArrow, ...newDots, newRightArrow);

    newLeftArrow.addEventListener('click', () => goLeft(newDots));
    newRightArrow.addEventListener('click', () => goRight(newDots));
    newDots.forEach((dot, i) => dot.addEventListener('click', () => clickDot(i, newDots)));
    
    return {
        newCarousel,
        newLeftArrow,
        newRightArrow,
        newDots,
    }
}

function loadDayData(dayData) {
    title.textContent = `${addr}, ${new Date(dayData.datetime).toLocaleDateString('en-US', { weekday: 'long'})} ${dayData.datetime}`;
    description.textContent = dayData.description;
    temp.children[1].textContent = `${dayData.temp}°C`;
    rain.children[1].textContent = `${dayData.precipprob}%`;
    uv.children[1].textContent = `${dayData.uvindex}`;
    windspeed.children[1].textContent = `${dayData.windspeed}`;
    sunrise.textContent = `Sunrise: ${new Date(dayData.sunriseEpoch * 1000).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true})}`;
    sunset.textContent = `Sunset: ${new Date(dayData.sunsetEpoch * 1000).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true})}`;
}

function goLeft(dots) {
    dots[idx].classList.remove('selected');
    idx = (idx - 1 + dayDatas.length) % dayDatas.length;
    loadDayData(dayDatas[idx]);
    dots[idx].classList.add('selected');
}

function goRight(dots) {
    dots[idx].classList.remove('selected');
    idx = (idx + 1) % dayDatas.length;
    loadDayData(dayDatas[idx]);
    dots[idx].classList.add('selected');
}

function clickDot(i, dots) {
    dots[idx].classList.remove('selected');
    idx = i;
    loadDayData(dayDatas[idx]);
    dots[idx].classList.add('selected');
}

async function searchButtonFunc() {
    try {
        const loc = searchInput.value;

        container.innerHTML = '';
        container.append(loading);

        const r = await getWeatherData(loc);
        addr = r.address;
        dayDatas = r.days;
        idx = 0;

        mainPage.lastElementChild.remove();
        const { newCarousel, newDots } = createCarouselNav(dayDatas.length);
        mainPage.append(newCarousel);
        
        newDots[0].click();

        container.innerHTML = '';
        container.append(mainPage);

    } catch (e) {
        container.innerHTML = '';
        container.append(error);
    }
    
}

searchInput.value = 'Singapore';
searchButton.click();
