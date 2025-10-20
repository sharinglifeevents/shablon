// просто получаем по айдишнику элементы из html
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const resultDiv = document.getElementById("result");

//навешиваем обработчик клика на кнопку, обязательно указывать тут async, так как запросы это асихронная операция в js
uploadBtn.addEventListener("click", async () => {

// тут просто очищаем предыдущий вывод
  resultDiv.textContent = "";
// берем наш файл
  const file = fileInput.files[0];
// на всякий проверка введен ли вообще файл или нет
  if (!file) {
    showError("Выберите файл!");
    return;
  }
//вот такой еще на всякий случай помимо того в html вариант проверки расширения файла, указываешь какие нужно форматы
  const allowedExtensions = ["txt", "csv"];
// потом тут обрезается у введенного файла его формат
  const fileExt = file.name.split(".").pop().toLowerCase();
// ну и если формат не входит в список то ошибка прилетает
  if (!allowedExtensions.includes(fileExt)) {
    showError("Недопустимый формат файла. Разрешены только .txt и .csv");
    return;
  }
// как я поняла формдата это просто удобное представление для файла чтобы его потом передать запросом, раньше не работала с такой штукой
  const formData = new FormData();
  formData.append("file", file);

  try {
    // ну и все тут по сути указваешь нужный url тебе, я тут какой то тестовый нашла вроде работает, тут обязательно await ставить
    const response = await fetch("https://httpbin.org/post", {
      method: "POST",
      body: formData,
    });
    // если что то не ок выбрасывается ошибка
    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }
    // если все ок то полученный ответ сервера добавляем в переменную и выводим
    const result = await response.text();
    showSuccess(`Файл успешно загружен! Ответ сервера: ${result}`);
  } catch (error) {
    showError(`Ошибка при загрузке: ${error.message}`);
  }finally {
    fileInput.value = '';  
  }
});
//функции которые вызываются выше
function showSuccess(message) {
  resultDiv.textContent = message;
}

function showError(message) {
  resultDiv.textContent = message;
}
