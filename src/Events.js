/*
   1. Создайте функцию createButton().
      Вставка в body button с текстом "Удали меня".
      При клике по button удалить этот button.
*/
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.appendChild(button);
}

/*
   2. Создайте функцию createArrList(arr).
      Выводит массив строк в виде маркированного списка внутри body.
      При наведении курсора на элемент списка у элемента создается атрибут title с его текстом.
*/
export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;

        // При наведении мыши создаем атрибут title
        li.addEventListener('mouseover', () => {
            li.setAttribute('title', li.textContent);
        });

        ul.appendChild(li);
    });

    document.body.appendChild(ul);
}

/*
   3. Создайте функцию createLink().
      Генерирует <a href="https://tensor.ru/">tensor</a> и вставляет в body.
      При первом клике в конец текста через пробел дописывается href.
      При следующем клике происходит действие по умолчанию.
*/
export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    let clicked = false;

    link.addEventListener('click', (event) => {
        if (!clicked) {
            // Отменяем переход по ссылке
            event.preventDefault();
            // Дописываем href в конец текста
            link.textContent += ' ' + link.href;
            // Запоминаем, что первый клик был
            clicked = true;
        }
        // При втором клике ничего не делаем — браузер выполнит действие по умолчанию
    });

    document.body.appendChild(link);
}

/*
   4. Создайте функцию createList().
      Генерирует <ul><li>Пункт</li></ul> и <button>Добавить пункт</button>.
      Клик по li добавляет "!" в конец текста.
      Клик по button добавляет новый li с текстом "Пункт".
      Клик по новому li также добавляет "!".
*/
export function createList() {
    // Создаем список
    const ul = document.createElement('ul');

    // Функция, которая добавляет "!" в конец текста li
    const addExclamation = (event) => {
        event.target.textContent += '!';
    };

    // Создаем первый элемент списка
    const firstLi = document.createElement('li');
    firstLi.textContent = 'Пункт';
    // Навешиваем обработчик
    firstLi.addEventListener('click', addExclamation);
    ul.appendChild(firstLi);

    // Создаем кнопку
    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    // Обработчик для кнопки
    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        // Навешиваем обработчик на новый li
        newLi.addEventListener('click', addExclamation);
        ul.appendChild(newLi);
    });

    // Вставляем в body
    document.body.appendChild(ul);
    document.body.appendChild(button);
}
