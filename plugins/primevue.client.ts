import { defineNuxtPlugin } from "#app";
import PrimeVue from "primevue/config";
import Aura from "@primevue/themes/aura";
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import Dropdown from "primevue/dropdown";
import Calendar from "primevue/calendar";
import Textarea from "primevue/textarea";
import Checkbox from "primevue/checkbox";
import Dialog from "primevue/dialog";
import ConfirmDialog from "primevue/confirmdialog";
import Toast from "primevue/toast";
import Paginator from "primevue/paginator";
import MultiSelect from "primevue/multiselect";
import FileUpload from "primevue/fileupload";
import Image from "primevue/image";
import Tag from "primevue/tag";
import Badge from "primevue/badge";
import ProgressSpinner from "primevue/progressspinner";
import Card from "primevue/card";
import Toolbar from "primevue/toolbar";
import Menu from "primevue/menu";
import Avatar from "primevue/avatar";
import Chip from "primevue/chip";
import Divider from "primevue/divider";
import Panel from "primevue/panel";
import TabView from "primevue/tabview";
import TabPanel from "primevue/tabpanel";
import Message from "primevue/message";
import InlineMessage from "primevue/inlinemessage";
import ConfirmationService from "primevue/confirmationservice";
import ToastService from "primevue/toastservice";

// Import PrimeIcons
import "primeicons/primeicons.css";

export default defineNuxtPlugin((nuxtApp) => {
  // Register PrimeVue
  nuxtApp.vueApp.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        prefix: "",
        cssLayer: true,
      },
    },
    ripple: true,
    inputStyle: "outlined",
    zIndex: {
      modal: 1100,
      overlay: 1000,
      menu: 1000,
      tooltip: 1100,
    },
  });

  // Register PrimeVue services
  nuxtApp.vueApp.use(ConfirmationService);
  nuxtApp.vueApp.use(ToastService);

  // Register PrimeVue components
  nuxtApp.vueApp.component("DataTable", DataTable);
  nuxtApp.vueApp.component("Column", Column);
  nuxtApp.vueApp.component("Button", Button);
  nuxtApp.vueApp.component("InputText", InputText);
  nuxtApp.vueApp.component("Dropdown", Dropdown);
  nuxtApp.vueApp.component("Calendar", Calendar);
  nuxtApp.vueApp.component("Textarea", Textarea);
  nuxtApp.vueApp.component("Checkbox", Checkbox);
  nuxtApp.vueApp.component("Dialog", Dialog);
  nuxtApp.vueApp.component("ConfirmDialog", ConfirmDialog);
  nuxtApp.vueApp.component("Toast", Toast);
  nuxtApp.vueApp.component("Paginator", Paginator);
  nuxtApp.vueApp.component("MultiSelect", MultiSelect);
  nuxtApp.vueApp.component("FileUpload", FileUpload);
  nuxtApp.vueApp.component("Image", Image);
  nuxtApp.vueApp.component("Tag", Tag);
  nuxtApp.vueApp.component("Badge", Badge);
  nuxtApp.vueApp.component("ProgressSpinner", ProgressSpinner);
  nuxtApp.vueApp.component("Card", Card);
  nuxtApp.vueApp.component("Toolbar", Toolbar);
  nuxtApp.vueApp.component("Menu", Menu);
  nuxtApp.vueApp.component("Avatar", Avatar);
  nuxtApp.vueApp.component("Chip", Chip);
  nuxtApp.vueApp.component("Divider", Divider);
  nuxtApp.vueApp.component("Panel", Panel);
  nuxtApp.vueApp.component("TabView", TabView);
  nuxtApp.vueApp.component("TabPanel", TabPanel);
  nuxtApp.vueApp.component("Message", Message);
  nuxtApp.vueApp.component("InlineMessage", InlineMessage);
});
