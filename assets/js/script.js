// فایل مربوط به منطق صفحه و ارتباط با رابط کاربری

const btn = document.getElementById("btn");
const resultElem = document.getElementById("result");

btn.addEventListener("click", async function () {
    resultElem.innerText = "در حال گرفتن داده از API ...";

    const data = await ApiManager.getExampleData();

    resultElem.innerText = "عنوان: " + data.title + "\n\nمتن: " + data.body;
});
