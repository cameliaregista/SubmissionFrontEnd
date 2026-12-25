class AppHeader extends HTMLElement {
  static get observedAttributes() {
    return ['app-name', 'tagline'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    const brand = document.createElement('span');
    brand.className = 'brand-name';
    brand.textContent = this.getAttribute('app-name') || 'Noto';

    const tagline = document.createElement('span');
    tagline.className = 'topbar-tagline';
    tagline.textContent = this.getAttribute('tagline') || 'Your personal notes';

    const mark = document.createElement('span');
    mark.className = 'brand-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = 'n.';

    const brandWrap = document.createElement('div');
    brandWrap.className = 'brand';
    brandWrap.append(mark, brand);

    const header = document.createElement('header');
    header.className = 'topbar';
    header.append(brandWrap, tagline);
    this.replaceChildren(header);
  }
}

customElements.define('app-header', AppHeader);
