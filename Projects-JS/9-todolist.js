const form = document.querySelector('form');
const allTasks = document.querySelector('#allTask');
const input = document.querySelector('#task');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (text === '') return;

    const parent = document.createElement('div');
    parent.style.marginBottom = '10px';

    const task = document.createElement('span');
    task.textContent = text;
    task.style.marginRight = '20px';

    const doneButton = document.createElement('button');
    doneButton.textContent = 'Done';
    doneButton.style.marginRight = '10px';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';

    parent.append(task, doneButton, deleteBtn);
    allTasks.append(parent);

    deleteBtn.addEventListener('click', () => {
        allTasks.removeChild(parent);
    });

    doneButton.addEventListener('click', () => {
        task.style.textDecoration = 'line-through';
        task.style.color = 'gray';
    });

    input.value = '';
});
