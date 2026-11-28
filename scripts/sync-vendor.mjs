import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outBase = path.join(root, "public", "vendor");

const copies = [
  // jQuery
  ["node_modules/jquery/dist/jquery.min.js", "jquery/jquery.min.js"],
  ["node_modules/jquery/dist/jquery.slim.min.js", "jquery/jquery.slim.min.js"],
  // jQuery UI
  ["node_modules/jquery-ui-dist/jquery-ui.min.js", "jquery-ui/jquery-ui.min.js"],
  ["node_modules/jquery-ui-dist/jquery-ui.min.css", "jquery-ui/jquery-ui.min.css"],
  ["node_modules/jquery-ui-dist/images", "jquery-ui/images"],
  // Select2
  ["node_modules/select2/dist/js/select2.full.min.js", "select2/select2.full.min.js"],
  ["node_modules/select2/dist/css/select2.min.css", "select2/select2.min.css"],
  // Date Range Picker + Moment
  ["node_modules/moment/min/moment.min.js", "moment/moment.min.js"],
  ["node_modules/daterangepicker/daterangepicker.js", "daterangepicker/daterangepicker.js"],
  ["node_modules/daterangepicker/daterangepicker.css", "daterangepicker/daterangepicker.css"],
  // DataTables
  ["node_modules/datatables.net/js/dataTables.min.js", "datatables/dataTables.min.js"],
  [
    "node_modules/datatables.net-dt/js/dataTables.dataTables.min.js",
    "datatables/dataTables.dataTables.min.js",
  ],
  [
    "node_modules/datatables.net-dt/css/dataTables.dataTables.min.css",
    "datatables/dataTables.dataTables.min.css",
  ],
  // jQuery QueryBuilder
  [
    "node_modules/jQuery-QueryBuilder/dist/js/query-builder.standalone.js",
    "query-builder/query-builder.standalone.js",
  ],
  [
    "node_modules/jQuery-QueryBuilder/dist/css/query-builder.default.css",
    "query-builder/query-builder.default.css",
  ],
  [
    "node_modules/jQuery-QueryBuilder/dist/css/query-builder.dark.css",
    "query-builder/query-builder.dark.css",
  ],
  // Jspreadsheet CE + Formula + jSuites
  ["node_modules/@jspreadsheet/formula/dist/index.js", "jspreadsheet/formula.js"],
  ["node_modules/jspreadsheet-ce/dist/index.js", "jspreadsheet/index.js"],
  ["node_modules/jspreadsheet-ce/dist/jspreadsheet.css", "jspreadsheet/jspreadsheet.css"],
  [
    "node_modules/jspreadsheet-ce/dist/jspreadsheet.themes.css",
    "jspreadsheet/jspreadsheet.themes.css",
  ],
  ["node_modules/jsuites/dist/jsuites.js", "jsuites/jsuites.js"],
  ["node_modules/jsuites/dist/jsuites.css", "jsuites/jsuites.css"],
  // PapaParse & Chart.js
  ["node_modules/papaparse/papaparse.min.js", "papaparse/papaparse.min.js"],
  ["node_modules/chart.js/dist/chart.umd.min.js", "chartjs/chart.umd.min.js"],
  // jQuery Validation & Toastr
  [
    "node_modules/jquery-validation/dist/jquery.validate.min.js",
    "jquery-validation/jquery.validate.min.js",
  ],
  ["node_modules/toastr/build/toastr.min.js", "toastr/toastr.min.js"],
  ["node_modules/toastr/build/toastr.min.css", "toastr/toastr.min.css"],
  // Flatpickr & FullCalendar
  ["node_modules/flatpickr/dist/flatpickr.min.js", "flatpickr/flatpickr.min.js"],
  ["node_modules/flatpickr/dist/flatpickr.min.css", "flatpickr/flatpickr.min.css"],
  ["node_modules/flatpickr/dist/l10n/ja.js", "flatpickr/ja.js"],
  ["node_modules/fullcalendar/index.global.min.js", "fullcalendar/index.global.min.js"],
  // Slick, Magnific Popup, Lightbox2
  ["node_modules/slick-carousel/slick/slick.min.js", "slick/slick.min.js"],
  ["node_modules/slick-carousel/slick/slick.css", "slick/slick.css"],
  ["node_modules/slick-carousel/slick/slick-theme.css", "slick/slick-theme.css"],
  ["node_modules/slick-carousel/slick/fonts", "slick/fonts"],
  [
    "node_modules/magnific-popup/dist/jquery.magnific-popup.min.js",
    "magnific-popup/jquery.magnific-popup.min.js",
  ],
  ["node_modules/magnific-popup/dist/magnific-popup.css", "magnific-popup/magnific-popup.css"],
  ["node_modules/lightbox2/dist/js/lightbox.min.js", "lightbox2/lightbox.min.js"],
  ["node_modules/lightbox2/dist/css/lightbox.min.css", "lightbox2/lightbox.min.css"],
  ["node_modules/lightbox2/dist/images", "lightbox2/images"],
  // Cookie Consent & js-cookie
  [
    "node_modules/vanilla-cookieconsent/dist/cookieconsent.umd.js",
    "cookieconsent/cookieconsent.umd.js",
  ],
  ["node_modules/vanilla-cookieconsent/dist/cookieconsent.css", "cookieconsent/cookieconsent.css"],
  ["node_modules/js-cookie/dist/js.cookie.min.js", "js-cookie/js.cookie.min.js"],
  // UI / CSS Frameworks
  ["node_modules/bootstrap/dist/css/bootstrap.min.css", "bootstrap/bootstrap.min.css"],
  ["node_modules/bootstrap/dist/js/bootstrap.bundle.min.js", "bootstrap/bootstrap.bundle.min.js"],
  ["node_modules/bulma/css/bulma.min.css", "bulma/bulma.min.css"],
  ["node_modules/materialize-css/dist/css/materialize.min.css", "materialize/materialize.min.css"],
  ["node_modules/materialize-css/dist/js/materialize.min.js", "materialize/materialize.min.js"],
  // SweetAlert2, Tippy.js + Popper, SortableJS, jsTree, mark.js, ion.rangeSlider
  ["node_modules/sweetalert2/dist/sweetalert2.all.min.js", "sweetalert2/sweetalert2.all.min.js"],
  ["node_modules/@popperjs/core/dist/umd/popper.min.js", "popper/popper.min.js"],
  ["node_modules/tippy.js/dist/tippy-bundle.umd.min.js", "tippy/tippy-bundle.umd.min.js"],
  ["node_modules/sortablejs/Sortable.min.js", "sortablejs/Sortable.min.js"],
  ["node_modules/jstree/dist/jstree.min.js", "jstree/jstree.min.js"],
  ["node_modules/jstree/dist/themes", "jstree/themes"],
  ["node_modules/mark.js/dist/jquery.mark.min.js", "markjs/jquery.mark.min.js"],
  [
    "node_modules/ion-rangeslider/js/ion.rangeSlider.min.js",
    "ion-rangeslider/ion.rangeSlider.min.js",
  ],
  [
    "node_modules/ion-rangeslider/css/ion.rangeSlider.min.css",
    "ion-rangeslider/ion.rangeSlider.min.css",
  ],
];

fs.rmSync(outBase, { recursive: true, force: true });
fs.mkdirSync(outBase, { recursive: true });

let copied = 0;
for (const [srcRel, dstRel] of copies) {
  const src = path.join(root, srcRel);
  const dst = path.join(outBase, dstRel);
  if (!fs.existsSync(src)) {
    console.error(`Missing vendor source: ${srcRel}`);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
  copied++;
}

console.log(`Synced ${copied} vendor entries into public/vendor/`);
