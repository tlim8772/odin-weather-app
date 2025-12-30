const VISUAL_CROSSING_KEY = 'LE28H55QKLF22VS9HYZ3E6BB6';

function getWeatherUrl(location) {
    return `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=LE28H55QKLF22VS9HYZ3E6BB6&contentType=json`
}

export async function getWeatherData(location) {
    const url = getWeatherUrl(location);
    const resp = await fetch(url);
    const data = await resp.json();
    const address = data.resolvedAddress;
    const days = data.days.slice(0, 10);
    return {address, days};
}

//let r = await getWeatherData('Singapore');
//console.log(r);
