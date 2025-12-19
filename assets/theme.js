document.addEventListener("DOMContentLoaded", function () {
  const menuItems = document.querySelectorAll(".header_top_left .menu_item");

  menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
      menuItems.forEach(function (el) {
        el.classList.remove("is_active");
      });
      this.classList.add("is_active");
    });
  });
});


document.addEventListener('DOMContentLoaded', function () {
  const openBtn = document.querySelector('.request-form');
  const drawer = document.querySelector('.request_drawer');
  const closeBtn = document.querySelector('.rd_close');
  if (!drawer) return;

  if (openBtn) {
    openBtn.addEventListener('click', function () {
      drawer.classList.add('is_open');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      drawer.classList.remove('is_open');
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      drawer.classList.remove('is_open');
    }
  });
});

