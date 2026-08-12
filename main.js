let list = []; 

while (true) {
    let input = prompt('Введите: add, имя ИЛИ del, имя ИЛИ stop');

    if (input === 'stop' || input === null) {
        break; 
    }

    
    let parts = input.split(', ');
    let action = parts[0];
    let name = parts[1];

    if (action === 'add') {
        list.push(name); 
        console.log('Добавили:', name);
    } 
    else if (action === 'del') {
        let position = list.indexOf(name); 
        
        if (position !== -1) {
            list.splice(position, 1); 
            console.log('Удалили:', name);
        } else {
            console.log('Такого имени нет в списке');
        }
    }

    console.log('Сейчас в списке:', list);
}

console.log('Готово! Итоговый массив:', list);