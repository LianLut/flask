document.addEventListener("DOMContentLoaded", () => {
    const flags = document.querySelectorAll('.flag');
    const slots = document.querySelectorAll('.drop-slot');

    flags.forEach(flag => {
        flag.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', flag.src);
            e.dataTransfer.setData('image/alt', flag.alt);
            
            let categoryId = flag.parentElement.id;
            if (categoryId === 'childhood-list' || categoryId === 'adult-list') {
                e.dataTransfer.setData('type', 'age');
            } else if (categoryId === 'sphere-list') {
                e.dataTransfer.setData('type', 'sphere');
            } else if (categoryId === 'path-list') {
                e.dataTransfer.setData('type', 'path');
            }
        });
    });

    slots.forEach(slot => {
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.classList.add('drag-over');
        });

        slot.addEventListener('dragleave', () => {
            slot.classList.remove('drag-over');
        });

        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            slot.classList.remove('drag-over');

            const imageSrc = e.dataTransfer.getData('text/plain');
            const type = e.dataTransfer.getData('type');
            const slotNumber = parseInt(slot.getAttribute('data-slot'));

            let isValid = false;
            if ((slotNumber === 1 || slotNumber === 5) && type === 'sphere') isValid = true;
            if (slotNumber === 2 && type === 'age' && e.dataTransfer.getData('image/alt').includes('Детство')) isValid = true;
            if (slotNumber === 3 && type === 'path') isValid = true;
            if (slotNumber === 4 && type === 'age' && e.dataTransfer.getData('image/alt').includes('Взросление')) isValid = true;

            if (isValid && (slotNumber === 1 || slotNumber === 5)) {
                const otherSlotNumber = slotNumber === 1 ? 5 : 1;
                const otherSlot = document.querySelector(`.drop-slot[data-slot="${otherSlotNumber}"]`);
                const otherImg = otherSlot.querySelector('img');
                
                if (otherImg && otherImg.src === imageSrc) {
                    alert('Нельзя использовать одну и ту же сферу дважды!');
                    isValid = false;
                }
            }

            if (isValid) {
                slot.innerHTML = '';
                const newImg = document.createElement('img');
                newImg.src = imageSrc;
                newImg.alt = e.dataTransfer.getData('image/alt');
                newImg.title = "Кликните, чтобы убрать";
                
                newImg.addEventListener('click', () => {
                    newImg.remove();
                });

                slot.appendChild(newImg);
            } else {
                alert('Этот флажок не подходит для этого места!');
            }
        });
    });
});
