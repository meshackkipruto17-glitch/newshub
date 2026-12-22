//fetching data from a news website API

const apiKey = "531f54a573ca4c9a83fa3249502ea58b"

const fetchData = async(category,pageSize)=>{
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=${pageSize}&apiKey=${apiKey}`
    const data = await fetch(url)
    const response = await data.json()
    console.log(response);
    return response.articles
};
//fetchData('general', 5)

//displaying breaking news
let breakingImg = document.querySelector ('#breakingImg')
let breakingNews_title = document.querySelector ('#breakingNews .title')
let breakingNews_description = document.querySelector('#breakingNews .description')
let topNews = document.querySelector ('.topNews')
let sportsNews = document.querySelector ('#sportsNews .newsBox')
let businessNews = document.querySelector ('#businessNews .newsBox')
let technologyNews = document.querySelector ('#technologyNews .newsBox')
let entertainmentNews = document.querySelector ('#entertainmentNews .newsBox')
let header= document.querySelector (' .header')
let toggleMenu = document.querySelector (' .bar')
let menu = document.querySelector ('nav ul')

const toggle = (e)=>{
    toggleMenu.classList.toggle('active')
    menu.classList.toggle('activeMenu')
}
toggleMenu.addEventListener('click', toggle)

//making header sticky
window.addEventListener('scroll',()=>{
    if(window.scrollY>50){
        header.classList.add('sticky')
    }
    else{
        header.classList.remove('sticky')
    }
});

//breakingNews
const add_breakingNews = (data)=>{
    breakingImg.innerHTML = `<img src=${data[0].urlToImage} alt="image">`
    breakingNews_title.innerHTML = `<a href=${data[0].url} target="_blank" ><h2>${data[0].title}</h2></a>`
    breakingNews_description.innerHTML = `${data[0].description}`
}
fetchData('general', 5).then(add_breakingNews)


//topheadlines

const add_topNews = (data)=>{
    let html = ''
    let title = ''
    data.forEach((element)=>{
        if (element.title.length<100){
            title = element.title
        }
        else{
            title = element.title.slice(0,100) + "..."
        }
        html += `<div class="news">
                    <div class="img">
                    <img src=${element.urlToImage} alt="image">
                    </div>
                    <div class="text">
                        <div class="title">
                        <a href=${element.url} target="_blank"><p>${title} </a></p>
                        </div>
                    </div>
                </div>`
    })
    topNews.innerHTML = html
}
fetchData('general', 20).then(add_topNews)

//sportsNews

const add_sportsNews = (data)=>{
    let html = ''
    let title = ''
    data.forEach((element)=>{
        if (element.title.length<100){
            title = element.title
        }
        else{
            title = element.title.slice(0,100) + "..."
        }
        html += `<div class="newsCard">
                    <div class="img">
                    <img src=${element.urlToImage} alt="image">
                    </div>
                    <div class="text">
                        <div class="title">
                        <a href=${element.url} target="_blank"><p>${title} </a></p>
                        </div>
                    </div>
                </div>`
    })
    sportsNews.innerHTML = html
}
fetchData('sports', 5).then(add_sportsNews)

//BusinessNews
const add_businessNews = (data)=>{
    let html = ''
    let title = ''
    data.forEach((element)=>{
        if (element.title.length<100){
            title = element.title
        }
        else{
            title = element.title.slice(0,100) + "..."
        }
        html += `<div class="newsCard">
                    <div class="img">
                    <img src=${element.urlToImage} alt="image">
                    </div>
                    <div class="text">
                        <div class="title">
                        <a href=${element.url} target="_blank"><p>${title} </a></p>
                        </div>
                    </div>
                </div>`
    })
    businessNews.innerHTML = html
}
fetchData('business', 5).then(add_businessNews)

// technology

const add_technologyNews = (data)=>{
    let html = ''
    let title = ''
    data.forEach((element)=>{
        if (element.title.length<100){
            title = element.title
        }
        else{
            title = element.title.slice(0,100) + "..."
        }
        html += `<div class="newsCard">
                    <div class="img">
                    <img src=${element.urlToImage} alt="image">
                    </div>
                    <div class="text">
                        <div class="title">
                        <a href=${element.url} target="_blank"><p>${title} </a></p>
                        </div>
                    </div>
                </div>`
    })
    technologyNews.innerHTML = html
}
fetchData('technology', 5).then(add_technologyNews)

// technology

const add_entertainmentNews = (data)=>{
    let html = ''
    let title = ''
    data.forEach((element)=>{
        if (element.title.length<100){
            title = element.title
        }
        else{
            title = element.title.slice(0,100) + "..."
        }
        html += `<div class="newsCard">
                    <div class="img">
                    <img src=${element.urlToImage} alt="image">
                    </div>
                    <div class="text">
                        <div class="title">
                        <a href=${element.url} target="_blank"><p>${title} </a></p>
                        </div>
                    </div>
                </div>`
    })
    entertainmentNews.innerHTML = html
}
fetchData('entertainment', 5).then(add_entertainmentNews)