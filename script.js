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

            // 🟢 ПРОВЕРКА СООТВЕТСТВИЯ СЛОТОВ:
            // Слоты 0, 1, 5, 6 = Сферы
            // Слот 2 = Детство
            // Слот 3 = Путь (по центру)
            // Слот 4 = Взросление
            
            const isSphereSlot = (slotNumber === 0 || slotNumber === 1 || slotNumber === 5 || slotNumber === 6);
            
            if (isSphereSlot && selectedFlag.category === 'sphere-list') isValid = true;
            if (slotNumber === 2 && selectedFlag.category === 'childhood-list') isValid = true;
            if (slotNumber === 3 && selectedFlag.category === 'path-list') isValid = true;
            if (slotNumber === 4 && selectedFlag.category === 'adult-list') isValid = true;

            // Проверка на дубликаты сфер (нельзя ставить одинаковые сферы на разные места)
            if (isValid && isSphereSlot) {
                const allSphereSlots = [0, 1, 5, 6];
                for (let s of allSphereSlots) {
                    if (s !== slotNumber) {
                        const otherSlot = document.querySelector(`.drop-slot[data-slot="${s}"]`);
                        const otherImg = otherSlot.querySelector('img');
                        
                        if (otherImg && otherImg.src === selectedFlag.src) {
                            alert('Нельзя использовать одну и ту же сферу дважды!');
                            return;
                        }
                    }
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

                // Снимаем выделение после установки
                flags.forEach(f => f.classList.remove('active'));
                selectedFlag = null;
            } else {
                alert('Этот флажок не подходит для этого места!');
            }
        });
    });
});
