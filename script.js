document.addEventListener('DOMContentLoaded', () => {
    const choosePlanButtons = document.querySelectorAll('.choose-plan');
    const startDispatchingButton = document.querySelector('.start-dispatching');

    choosePlanButtons.forEach(button => {
        button.addEventListener('click', () => {
            const planType = button.dataset.plan;
            window.location.href = `contact.html?plan=${planType}`;
        });
    });

    if (startDispatchingButton) {
        startDispatchingButton.addEventListener('click', () => {
            window.location.href = 'plans.html';
        });
    }
});

