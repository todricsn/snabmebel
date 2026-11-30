export function setupShop({selection, renderLocker, presets}) {
  const product = document.querySelector('[data-product]');
  const dialog = document.querySelector('#shop-dialog');
  if (!dialog) return;
  const form = dialog.querySelector('form');
  let configuration = '';
  if (product) {
    const field = name => product.querySelector('[name="'+name+'"]');
    const index = Number(product.dataset.product);
    const update = () => {
      const state = selection({...presets[index], sections:Number(field('sections').value),
        quantity:Number(field('quantity').value), mode:'layout'});
      product.querySelector('.product-visual').innerHTML = renderLocker(state,'product-sketch');
      const count = 'Мест в одном шкафу: '+state.places+' · Всего мест: '+state.totalPlaces;
      product.querySelector('output').textContent = count;
      configuration = [product.querySelector('h1').textContent,'Секций: '+state.sections+' · Ярусов: '+state.tiers,'Количество шкафов: '+state.quantity,count].join('\n');
      const url = new URL(product.querySelector('[data-full]').href);
      url.search = new URLSearchParams({model:index,sections:state.sections,quantity:state.quantity});
      product.querySelector('[data-full]').href = url.href;
    };
    product.addEventListener('input',update);
    update();
  }
  document.querySelectorAll('[data-inquiry]').forEach(button => button.addEventListener('click', () => {
    form.reset();
    const kind = button.dataset.inquiry;
    const visit = kind==='visit';
    if (product && !product.querySelector('[name="quantity"]').reportValidity()) return;
    dialog.querySelector('h2').textContent = visit?'Визит на производство':kind==='locker'?'Расчёт стоимости шкафа':'Подбор замка';
    form.elements.subject.value = dialog.querySelector('h2').textContent;
    form.elements.details.value = visit?'Согласуем удобные день и время визита.':kind==='locker'?configuration:button.dataset.lock;
    dialog.querySelector('output').textContent = form.elements.details.value;
    dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  form.addEventListener('submit',event=>event.preventDefault());
}
