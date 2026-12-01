import * as React from "react";
import {
  AlignCenter, AlignLeft, AlignRight, ArrowLeft, ArrowRight, Bell, Bold, Calendar, Check, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, Copy, Download, Eye, EyeOff, Filter, Heart, Home, Inbox, Info, Italic, Layers, Link,
  Lock, LogOut, Mail, Menu, MoreHorizontal, MoreVertical, Palette, Pencil, Plus, RefreshCw, Search, Send, Settings,
  Share, Star, Trash2, Underline, Upload, User, Users, X,
} from "lucide-react";

import * as alert from "@/components/ui/alert";
import * as badge from "@/components/ui/badge";
import * as banner from "@/components/ui/banner";
import * as breadcrumb from "@/components/ui/breadcrumb";
import * as button from "@/components/ui/button";
import * as buttonGroup from "@/components/ui/button-group";
import * as card from "@/components/ui/card";
import * as checkbox from "@/components/ui/checkbox";
import * as combobox from "@/components/ui/combobox";
import * as datePicker from "@/components/ui/date-picker";
import * as dialog from "@/components/ui/dialog";
import * as dropdownMenu from "@/components/ui/dropdown-menu";
import * as emptyState from "@/components/ui/empty-state";
import * as fileUpload from "@/components/ui/file-upload";
import * as formField from "@/components/ui/form-field";
import * as iconButton from "@/components/ui/icon-button";
import * as input from "@/components/ui/input";
import * as linkList from "@/components/ui/link-list";
import * as materialIcon from "@/components/ui/material-icon";
import * as navLink from "@/components/ui/nav-link";
import * as pagination from "@/components/ui/pagination";
import * as progress from "@/components/ui/progress";
import * as radio from "@/components/ui/radio";
import * as searchField from "@/components/ui/search-field";
import * as segmentedControl from "@/components/ui/segmented-control";
import * as select from "@/components/ui/select";
import * as sideNav from "@/components/ui/side-nav";
import * as skeleton from "@/components/ui/skeleton";
import * as slider from "@/components/ui/slider";
import * as spinner from "@/components/ui/spinner";
import * as stepper from "@/components/ui/stepper";
import * as switchModule from "@/components/ui/switch";
import * as tabs from "@/components/ui/tabs";
import * as tag from "@/components/ui/tag";
import * as toast from "@/components/ui/toast";
import * as toolbar from "@/components/ui/toolbar";
import * as tooltip from "@/components/ui/tooltip";
import * as utils from "@/lib/utils";

/**
 * Icons the sandbox can import from "lucide-react". A curated set, not the whole library, which
 * would add hundreds of KB to the page. Add a name here to make it importable.
 */
const LUCIDE = {
  AlignCenter, AlignLeft, AlignRight, ArrowLeft, ArrowRight, Bell, Bold, Calendar, Check, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, Copy, Download, Eye, EyeOff, Filter, Heart, Home, Inbox, Info, Italic, Layers, Link,
  Lock, LogOut, Mail, Menu, MoreHorizontal, MoreVertical, Palette, Pencil, Plus, RefreshCw, Search, Send, Settings,
  Share, Star, Trash2, Underline, Upload, User, Users, X,
};

/** Every module a sandbox example may import, by its import path. */
export const SANDBOX_MODULES: Record<string, Record<string, unknown>> = {
  react: { ...React, default: React },
  "lucide-react": LUCIDE,
  "@/lib/utils": utils,
  "@/components/ui/alert": alert,
  "@/components/ui/badge": badge,
  "@/components/ui/banner": banner,
  "@/components/ui/breadcrumb": breadcrumb,
  "@/components/ui/button": button,
  "@/components/ui/button-group": buttonGroup,
  "@/components/ui/card": card,
  "@/components/ui/checkbox": checkbox,
  "@/components/ui/combobox": combobox,
  "@/components/ui/date-picker": datePicker,
  "@/components/ui/dialog": dialog,
  "@/components/ui/dropdown-menu": dropdownMenu,
  "@/components/ui/empty-state": emptyState,
  "@/components/ui/file-upload": fileUpload,
  "@/components/ui/form-field": formField,
  "@/components/ui/icon-button": iconButton,
  "@/components/ui/input": input,
  "@/components/ui/link-list": linkList,
  "@/components/ui/material-icon": materialIcon,
  "@/components/ui/nav-link": navLink,
  "@/components/ui/pagination": pagination,
  "@/components/ui/progress": progress,
  "@/components/ui/radio": radio,
  "@/components/ui/search-field": searchField,
  "@/components/ui/segmented-control": segmentedControl,
  "@/components/ui/select": select,
  "@/components/ui/side-nav": sideNav,
  "@/components/ui/skeleton": skeleton,
  "@/components/ui/slider": slider,
  "@/components/ui/spinner": spinner,
  "@/components/ui/stepper": stepper,
  "@/components/ui/switch": switchModule,
  "@/components/ui/tabs": tabs,
  "@/components/ui/tag": tag,
  "@/components/ui/toast": toast,
  "@/components/ui/toolbar": toolbar,
  "@/components/ui/tooltip": tooltip,
};

export const LUCIDE_ICON_NAMES = Object.keys(LUCIDE);
