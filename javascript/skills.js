(() => {
    const modal = document.querySelector('#skill-detail');
    if (!modal || typeof modal.showModal !== 'function') return;
    let items = [];
    const get = selector => modal.querySelector(selector);
    let index = 0;

    function show(position) {
        index = (position + items.length) % items.length;
        const item = items[index];
        get('.detail-category').textContent = item.closest('article').querySelector('h2').textContent;
        get('#skill-name').textContent = item.textContent;
        get('#skill-note').textContent = item.dataset.note;
        get('.detail-count').textContent = (index + 1) + ' / ' + items.length;
        const icon = document.createElement('span');
        icon.textContent = item.dataset.icon;
        get('.detail-art').replaceChildren(icon);
        if (!modal.open) modal.showModal();
        modal.scrollTop = 0;
    }

    document.querySelectorAll('.skill-list article').forEach(card => {
        const group = [...card.querySelectorAll('li')];
        if (!group.length) return;

        function addTrigger(element, position) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = element.textContent;
            button.setAttribute('aria-haspopup', 'dialog');
            button.addEventListener('click', () => {
                items = group;
                show(position);
            });
            element.replaceChildren(button);
        }

        // The heading's hit area covers the card, with separate buttons above it.
        addTrigger(card.querySelector('h2'), 0);
        group.forEach(addTrigger);
    });
    document.querySelector('.toolkit header p').textContent =
        'Select a card to explore its skills, or choose a skill to jump straight to it.';
    get('.detail-close').onclick = () => modal.close();
    get('.detail-prev').onclick = () => show(index - 1);
    get('.detail-next').onclick = () => show(index + 1);
    modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
    modal.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowRight') show(index + 1);
        if (e.key === 'ArrowLeft') show(index - 1);
    });
})();
