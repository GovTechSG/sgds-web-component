import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "@govtechsg/sgds-web-component/themes/day.css";
import "@govtechsg/sgds-web-component/css/sgds.css";
import "@govtechsg/sgds-web-component";
import "./index.css";
import SidebarLayout from "./SidebarLayout";
import AlertLinkPage from "./pages/alertlink";
import AlertPage from "./pages/alert";
import AccordionPage from "./pages/accordion";
import AppnavPage from "./pages/appnav";
import AvatarGroupPage from "./pages/avatargroup";
import AvatarPage from "./pages/avatar";
import ButtonPage from "./pages/button";
import BadgePage from "./pages/badge";
import CardPage from "./pages/card";
import BreadcrumbPage from "./pages/breadcrumb";
import CheckboxGroupPage from "./pages/checkboxgroup";
import CloseButtonPage from "./pages/closebutton";
import ComboBoxPage from "./pages/combobox";
import DataTablePage from "./pages/datatable";
import DatepickerPage from "./pages/datepicker";
import DescriptionListGroupPage from "./pages/descriptionlistgroup";
import DividerPage from "./pages/divider";
import DrawerPage from "./pages/drawer";
import FileUploadPage from "./pages/fileupload";
import DropdownPage from "./pages/dropdown";
import IconButtonPage from "./pages/iconbutton";
import IconPage from "./pages/icon";
import FooterPage from "./pages/footer";
import IconListPage from "./pages/iconlist";
import ImageCardPage from "./pages/imagecard";
import InputPage from "./pages/input";
import MainnavPage from "./pages/mainnav";
import MastheadPage from "./pages/masthead";
import ModalPage from "./pages/modal";
import LinkPage from "./pages/link";
import IconCardPage from "./pages/iconcard";
import OtpInputPage from "./pages/otpinput";
import OverflowMenuPage from "./pages/overflowmenu";
import PaginationPage from "./pages/pagination";
import ProgressBarPage from "./pages/progressbar";
import QuantityTogglePage from "./pages/quantitytoggle";
import RadioGroupPage from "./pages/radiogroup";
import SidenavPage from "./pages/sidenav";
import SidebarPage from "./pages/sidebar";
import SkeletonPage from "./pages/skeleton";
import SpinnerPage from "./pages/spinner";
import SelectPage from "./pages/select";
import StatusDotPage from "./pages/statusdot";
import SubnavPage from "./pages/subnav";
import StepPage from "./pages/step";
import StepperPage from "./pages/stepper";
import TabGroupPage from "./pages/tabgroup";
import SystemBannerPage from "./pages/systembanner";
import TableOfContentsPage from "./pages/tableofcontents";
import SwitchPage from "./pages/switch";
import ThumbnailCardPage from "./pages/thumbnailcard";
import TextareaPage from "./pages/textarea";
import TablePage from "./pages/table";
import ToastContainerPage from "./pages/toastcontainer";
import TooltipPage from "./pages/tooltip";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SidebarLayout />}>
          <Route index element={<Navigate to="/alertlink" replace />} />
          <Route path="/alertlink" element={<AlertLinkPage />} />
          <Route path="/alert" element={<AlertPage />} />
          <Route path="/accordion" element={<AccordionPage />} />
          <Route path="/appnav" element={<AppnavPage />} />
          <Route path="/avatargroup" element={<AvatarGroupPage />} />
          <Route path="/avatar" element={<AvatarPage />} />
          <Route path="/button" element={<ButtonPage />} />
          <Route path="/badge" element={<BadgePage />} />
          <Route path="/card" element={<CardPage />} />
          <Route path="/breadcrumb" element={<BreadcrumbPage />} />
          <Route path="/checkboxgroup" element={<CheckboxGroupPage />} />
          <Route path="/closebutton" element={<CloseButtonPage />} />
          <Route path="/combobox" element={<ComboBoxPage />} />
          <Route path="/datatable" element={<DataTablePage />} />
          <Route path="/datepicker" element={<DatepickerPage />} />
          <Route path="/descriptionlistgroup" element={<DescriptionListGroupPage />} />
          <Route path="/divider" element={<DividerPage />} />
          <Route path="/drawer" element={<DrawerPage />} />
          <Route path="/fileupload" element={<FileUploadPage />} />
          <Route path="/dropdown" element={<DropdownPage />} />
          <Route path="/iconbutton" element={<IconButtonPage />} />
          <Route path="/icon" element={<IconPage />} />
          <Route path="/footer" element={<FooterPage />} />
          <Route path="/iconlist" element={<IconListPage />} />
          <Route path="/imagecard" element={<ImageCardPage />} />
          <Route path="/input" element={<InputPage />} />
          <Route path="/mainnav" element={<MainnavPage />} />
          <Route path="/masthead" element={<MastheadPage />} />
          <Route path="/modal" element={<ModalPage />} />
          <Route path="/link" element={<LinkPage />} />
          <Route path="/iconcard" element={<IconCardPage />} />
          <Route path="/otpinput" element={<OtpInputPage />} />
          <Route path="/overflowmenu" element={<OverflowMenuPage />} />
          <Route path="/pagination" element={<PaginationPage />} />
          <Route path="/progressbar" element={<ProgressBarPage />} />
          <Route path="/quantitytoggle" element={<QuantityTogglePage />} />
          <Route path="/radiogroup" element={<RadioGroupPage />} />
          <Route path="/sidenav" element={<SidenavPage />} />
          <Route path="/sidebar" element={<SidebarPage />} />
          <Route path="/skeleton" element={<SkeletonPage />} />
          <Route path="/spinner" element={<SpinnerPage />} />
          <Route path="/select" element={<SelectPage />} />
          <Route path="/statusdot" element={<StatusDotPage />} />
          <Route path="/subnav" element={<SubnavPage />} />
          <Route path="/step" element={<StepPage />} />
          <Route path="/stepper" element={<StepperPage />} />
          <Route path="/tabgroup" element={<TabGroupPage />} />
          <Route path="/systembanner" element={<SystemBannerPage />} />
          <Route path="/tableofcontents" element={<TableOfContentsPage />} />
          <Route path="/switch" element={<SwitchPage />} />
          <Route path="/thumbnailcard" element={<ThumbnailCardPage />} />
          <Route path="/textarea" element={<TextareaPage />} />
          <Route path="/table" element={<TablePage />} />
          <Route path="/toastcontainer" element={<ToastContainerPage />} />
          <Route path="/tooltip" element={<TooltipPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
