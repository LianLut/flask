document.addEventListener("DOMContentLoaded", () => {
    const flags = document.querySelectorAll('.flag');
    const slots = document.querySelectorAll('.drop-slot');
    
    let selectedFlag = null; // Переменная для хранения выбранного флажка

    // --- Логика выбора флажка в инвентаре ---
    flags.forEach(flag => {
        flag.addEventListener('click', () => {
            // Убираем подсветку со всех флажков
            flags.forEach(f => f.classList.remove('active'));
            
            // Если кликнули на тот же флажок, что уже выбран - отменяем выбор
            if (selectedFlag === flag) {
                selectedFlag = null;
                return;
            }

            // Запоминаем флажок и подсвечиваем его
            selectedFlag = {
                src: flag.src,
                alt: flag.alt,
                category: flag.parentElement.id
            };
            flag.classList.add('active');
        });
    });

    // --- Логика установки флажка в слот ---
    slots.forEach(slot => {
        slot.addEventListener('click', (e) => {
            // Если кликнули на уже стоящий там флажок, удаляем его
            if (e.target.tagName === 'IMG') {
                e.target.remove();
                return;
            }

            // Если ничего не выбрано в инвентаре - ничего не делаем
            if (!selectedFlag) {
                alert('Сначала выберите флажок в списке выше!');
                return;
            }

            const slotNumber = parseInt(slot.getAttribute('data-slot'));
            let isValid = false;

            // Проверка соответствия категорий слотам
            // Слот 1 и 5 = Сферы
            // Слот 2 = Детство
            // Слот 3 = Путь
            // Слот 4 = Взросление
            if ((slotNumber === 1 || slotNumber === 5) && selectedFlag.category === 'sphere-list') isValid = true;
            if (slotNumber === 2 && selectedFlag.category === 'childhood-list') isValid = true;
            if (slotNumber === 3 && selectedFlag.category === 'path-list') isValid = true;
            if (slotNumber === 4 && selectedFlag.category === 'adult-list') isValid = true;

            // Проверка на дубликат сферы (1 и 5 место)
            if (isValid && (slotNumber === 1 || slotNumber === 5)) {
                const otherSlotNumber = slotNumber === 1 ? 5 : 1;
                const otherSlot = document.querySelector(`.drop-slot[data-slot="${otherSlotNumber}"]`);
                const otherImg = otherSlot.querySelector('img');
                
                if (otherImg && otherImg.src === selectedFlag.src) {
                    alert('Нельзя использовать одну и ту же сферу дважды!');
                    return;
                }
            }

            if (isValid) {
                // Очищаем слот и ставим туда флажок
                slot.innerHTML = '';
                const newImg = document.createElement('img');
                newImg.src = selectedFlag.src;
                newImg.alt = selectedFlag.alt;
                newImg.title = "Кликните, чтобы убрать";
                
                slot.appendChild(newImg);

                // Снимаем выделение после установки (опционально, для удобства)
                flags.forEach(f => f.classList.remove('active'));
                selectedFlag = null;
            } else {
                alert('Этот флажок не подходит для этого места!');
            }
        });
    });
});
