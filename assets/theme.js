document.addEventListener("DOMContentLoaded", function () {
  const headerTopMenu = document.querySelectorAll('.header_top .header_top_left .menu_item');
  const headerMainMenu = document.querySelectorAll('.header .header__column header-menu');
  headerTopMenu?.forEach((link) => link.classList.remove('is_active'));
  headerMainMenu?.forEach((mainmenu) => mainmenu.classList.remove('is_active'));
  headerTopMenu[0]?.classList.add('is_active');
  headerMainMenu[0]?.classList.add('is_active');

  const menuItems = document.querySelectorAll(".header_top_left .menu_item");
  menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
      menuItems.forEach(function (el) {
        el.classList.remove("is_active");
      });
      const menuHandle = this.getAttribute('data-menu');
      headerMainMenu.forEach((mainmenu) => {
        mainmenu.classList.remove("is_active");
        const mainmenuHandle = mainmenu.getAttribute('data-getmenu');
        if(menuHandle.trim().toLowerCase() === mainmenuHandle?.trim().toLowerCase()){
          mainmenu.classList.add("is_active");;
        }
      });
      console.log(menuHandle);
      this.classList.add("is_active");
    });
  });

});

