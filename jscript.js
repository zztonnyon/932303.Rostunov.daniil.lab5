document.addEventListener('DOMContentLoaded', function() {
    // Находим все кнопки открытия модальных окон
    const openButtons = document.querySelectorAll('.open-modal-btn');
    // Находим все модальные окна
    const modals = document.querySelectorAll('.modal');
    // Находим все кнопки закрытия
    const closeButtons = document.querySelectorAll('.close-btn');

    // Функция для открытия модального окна
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }

    // Функция для закрытия модального окна
    function closeModal(modal) {
        modal.classList.remove('active');
    }

    // Добавляем обработчики для кнопок открытия
    openButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal-id');
            openModal(modalId);
        });
    });

    // Добавляем обработчики для кнопок закрытия
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });

    // Закрытие модального окна при клике на фон
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    });

    // Закрытие модального окна при нажатии Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    closeModal(modal);
                }
            });
        }
    });
});