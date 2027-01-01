{
    let title = document.getElementById("title");
    title.textContent = "Hello DOM!";
}

{
    let first = document.querySelector(".info");
    first.style.color = "blue";
    first.style.fontSize = "20px";
}

{
    let paragraphs = document.querySelectorAll(".info");
    paragraphs.forEach((p) => {
        p.style.fontWeight = "bold";
        p.style.fontStyle = "italic";
    });
}

{
    let box = document.getElementById("box");
    box.innerHTML = "<b>Bold</b> text inside the box";
    console.log(box.innerHTML);
    console.log(box.textContent);
    console.log("innerHTML includes the tags, textContent is only the text");
}

{
    let box = document.getElementById("box");
    box.classList.add("highlight");
    console.log(box.classList.contains("highlight"));
    let items = document.querySelectorAll("#skills li");
    items[1].classList.add("highlight");
}

{
    let link = document.getElementById("link");
    link.textContent = "Open MDN Docs";
    link.setAttribute("href", "https://developer.mozilla.org");
    link.setAttribute("target", "_blank");
    console.log(link.getAttribute("href"));
}

{
    let items = document.querySelectorAll("#skills li");
    items.forEach((item, index) => {
        item.textContent = (index + 1) + ". " + item.textContent;
    });
}

{
    let input = document.getElementById("nameInput");
    input.value = "Aman";
    console.log(input.value);
    let items = document.querySelectorAll("#skills li");
    console.log(items.length);
    console.log(items[items.length - 1].textContent);
}

{
    document.title = "Day 7 - Done";
}
