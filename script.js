const GAME_AREA = document.getElementById("game-area")
const THE_BUTTON = document.getElementById("the-diamond").querySelector("button")
const THE_DIAMOND = document.getElementById("the-diamond").querySelector("img")
const DIAMOND_DUST_COUNTER = document.getElementById("diamond-dust-counter")
const SHOP_OPEN = document.getElementById("shop-open")

const SHOP_AREA = document.getElementById("shop-area")
const SHOP_CLOSE = document.getElementById("shop-close")

let score = 0
SHOP_AREA.style.display = "none"



function Update() {
    DIAMOND_DUST_COUNTER.innerHTML = "Diamond Dust: " + score
}

function DiamondClick() {
    THE_DIAMOND.classList.remove("diamond-hit-anim")
    void THE_DIAMOND.offsetTop
    THE_DIAMOND.classList.add("diamond-hit-anim")

    score++
    Update()
}

function ToggleShop() {
    const on = SHOP_AREA.style.display !== "none"
    GAME_AREA.style.display = on ? "" : "none"
    SHOP_AREA.style.display = on ? "none" : ""
}



THE_BUTTON.addEventListener("click", DiamondClick)

SHOP_OPEN.addEventListener("click", ToggleShop)
SHOP_CLOSE.addEventListener("click", ToggleShop)