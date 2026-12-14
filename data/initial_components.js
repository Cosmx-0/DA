/**
 * UIForge Initial Components Seed (Mixed Categories: Uiverse + HyperUI)
 * Updated: 2026-12-14T07:24:30.016Z
 * Total: 36
 */
window.INITIAL_COMPONENTS = [
  {
    "id": "hui-hyperui-application-button-groups-1",
    "friendlyId": "hyperui-application-button-groups-1",
    "title": "Base (HyperUI)",
    "author": "hyperui",
    "category": "Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:24.438Z",
    "html": "<div class=\"flex justify-center p-6\">\n<div class=\"inline-flex\">\n      <button\n        class=\"rounded-s-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-auto disabled:opacity-50\"\n      >\n        View\n      </button>\n\n      <button\n        class=\"-ms-px border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-auto disabled:opacity-50\"\n      >\n        Edit\n      </button>\n\n      <button\n        class=\"-ms-px rounded-e-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-auto disabled:opacity-50\"\n      >\n        Delete\n      </button>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "button-groups"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-checkboxes-1",
    "friendlyId": "hyperui-application-checkboxes-1",
    "title": "Base (HyperUI)",
    "author": "hyperui",
    "category": "Checkboxes",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.203Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset>\n      <legend class=\"sr-only\">Checkboxes</legend>\n\n      <div class=\"flex flex-col items-start gap-3\">\n        <label for=\"Option1\" class=\"inline-flex items-center gap-3\">\n          <input type=\"checkbox\" class=\"size-5 rounded border-gray-300 shadow-sm\" id=\"Option1\" />\n\n          <span class=\"font-medium text-gray-700\"> Option 1 </span>\n        </label>\n\n        <label for=\"Option2\" class=\"inline-flex items-center gap-3\">\n          <input type=\"checkbox\" class=\"size-5 rounded border-gray-300 shadow-sm\" id=\"Option2\" />\n\n          <span class=\"font-medium text-gray-700\"> Option 2 </span>\n        </label>\n\n        <label for=\"Option3\" class=\"inline-flex items-center gap-3\">\n          <input type=\"checkbox\" class=\"size-5 rounded border-gray-300 shadow-sm\" id=\"Option3\" />\n\n          <span class=\"font-medium text-gray-700\"> Option 3 </span>\n        </label>\n      </div>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "checkboxes"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-form-layouts-1",
    "friendlyId": "hyperui-application-form-layouts-1",
    "title": "Sectioned (HyperUI)",
    "author": "hyperui",
    "category": "Forms",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.511Z",
    "html": "<div class=\"mx-auto max-w-4xl p-6\">\n<form action=\"#\" class=\"divide-y divide-gray-200\">\n      <section\n        aria-labelledby=\"profile-heading\"\n        class=\"grid grid-cols-1 gap-6 py-8 first:pt-0 md:grid-cols-3\"\n      >\n        <div>\n          <h2 id=\"profile-heading\" class=\"text-base font-semibold text-gray-900\">Profile</h2>\n          <p class=\"mt-1 text-sm text-gray-600\">This is shown to the rest of your team.</p>\n        </div>\n        <div class=\"grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-2\">\n          <div>\n            <label for=\"full-name\" class=\"block text-sm font-medium text-gray-700\">Full name</label>\n            <input\n              type=\"text\"\n              id=\"full-name\"\n              autocomplete=\"name\"\n              value=\"Priya Natarajan\"\n              class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n            />\n          </div>\n          <div>\n            <label for=\"email-address\" class=\"block text-sm font-medium text-gray-700\"\n              >Email address</label\n            >\n            <input\n              type=\"email\"\n              id=\"email-address\"\n              autocomplete=\"email\"\n              value=\"priya@orbitly.com\"\n              class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n            />\n          </div>\n          <div class=\"sm:col-span-2\">\n            <label for=\"bio\" class=\"block text-sm font-medium text-gray-700\">Bio</label>\n            <textarea\n              id=\"bio\"\n              rows=\"3\"\n              aria-describedby=\"bio-hint\"\n              class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n            >\nHead of operations at Orbitly.</textarea>\n            <p id=\"bio-hint\" class=\"mt-1 text-xs text-gray-600\">\n              A short line about your role. Up to 160 characters.\n            </p>\n          </div>\n        </div>\n      </section>\n      <section\n        aria-labelledby=\"regional-heading\"\n        class=\"grid grid-cols-1 gap-6 py-8 md:grid-cols-3\"\n      >\n        <div>\n          <h2 id=\"regional-heading\" class=\"text-base font-semibold text-gray-900\">Regional</h2>\n          <p class=\"mt-1 text-sm text-gray-600\">Dates, times and currency use these settings.</p>\n        </div>\n        <div class=\"grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-2\">\n          <div>\n            <label for=\"language\" class=\"block text-sm font-medium text-gray-700\">Language</label>\n            <select\n              id=\"language\"\n              class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n            >\n              <option selected>English</option>\n              <option>Deutsch</option>\n              <option>Français</option>\n            </select>\n          </div>\n          <div>\n            <label for=\"timezone\" class=\"block text-sm font-medium text-gray-700\">Time zone</label>\n            <select\n              id=\"timezone\"\n              class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n            >\n              <option selected>London (GMT)</option>\n              <option>New York (EST)</option>\n              <option>Tokyo (JST)</option>\n            </select>\n          </div>\n        </div>\n      </section>\n      <div class=\"flex justify-end gap-3 pt-6\">\n        <button\n          type=\"button\"\n          class=\"rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2\"\n        >\n          Cancel\n        </button>\n        <button\n          type=\"submit\"\n          class=\"rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2\"\n        >\n          Save changes\n        </button>\n      </div>\n    </form>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "form-layouts"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-inputs-1",
    "friendlyId": "hyperui-application-inputs-1",
    "title": "Base (HyperUI)",
    "author": "hyperui",
    "category": "Inputs",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:26.190Z",
    "html": "<div class=\"mx-auto max-w-sm p-6\">\n<label for=\"Email\">\n      <span class=\"text-sm font-medium text-gray-700\"> Email </span>\n\n      <input\n        type=\"email\"\n        autocomplete=\"email\"\n        id=\"Email\"\n        class=\"mt-0.5 w-full rounded border-gray-300 shadow-sm sm:text-sm\"\n      />\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "inputs"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-loaders-1",
    "friendlyId": "hyperui-application-loaders-1",
    "title": "Spinner (HyperUI)",
    "author": "hyperui",
    "category": "Loaders",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.182Z",
    "html": "<div class=\"flex min-h-screen items-center justify-center p-6\">\n<div role=\"status\" aria-label=\"Loading\">\n      <svg\n        class=\"mx-auto size-8 animate-spin text-indigo-600\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n        fill=\"none\"\n        viewBox=\"0 0 24 24\"\n        aria-hidden=\"true\"\n      >\n        <circle\n          class=\"opacity-25\"\n          cx=\"12\"\n          cy=\"12\"\n          r=\"10\"\n          stroke=\"currentColor\"\n          stroke-width=\"4\"\n        ></circle>\n\n        <path\n          class=\"opacity-75\"\n          fill=\"currentColor\"\n          d=\"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z\"\n        ></path>\n      </svg>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "loaders"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-radio-groups-1",
    "friendlyId": "hyperui-application-radio-groups-1",
    "title": "Base (HyperUI)",
    "author": "hyperui",
    "category": "Radio Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.833Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset class=\"space-y-3\">\n      <legend class=\"sr-only\">Delivery</legend>\n\n      <div>\n        <label\n          for=\"DeliveryStandard\"\n          class=\"flex items-center justify-between gap-4 rounded border border-gray-300 bg-white p-3 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50 has-checked:border-blue-600 has-checked:ring-1 has-checked:ring-blue-600\"\n        >\n          <p class=\"text-gray-700\">Standard</p>\n\n          <p class=\"text-gray-900\">Free</p>\n\n          <input\n            type=\"radio\"\n            name=\"DeliveryOption\"\n            value=\"DeliveryStandard\"\n            id=\"DeliveryStandard\"\n            class=\"sr-only\"\n            checked\n          />\n        </label>\n      </div>\n\n      <div>\n        <label\n          for=\"DeliveryPriority\"\n          class=\"flex items-center justify-between gap-4 rounded border border-gray-300 bg-white p-3 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50 has-checked:border-blue-600 has-checked:ring-1 has-checked:ring-blue-600\"\n        >\n          <p class=\"text-gray-700\">Next Day</p>\n\n          <p class=\"text-gray-900\">£9.99</p>\n\n          <input\n            type=\"radio\"\n            name=\"DeliveryOption\"\n            value=\"DeliveryPriority\"\n            id=\"DeliveryPriority\"\n            class=\"sr-only\"\n          />\n        </label>\n      </div>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "radio-groups"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-toasts-1",
    "friendlyId": "hyperui-application-toasts-1",
    "title": "Success (HyperUI)",
    "author": "hyperui",
    "category": "Notifications",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.133Z",
    "html": "<div class=\"ml-auto max-w-md p-6\">\n<div\n      data-toast\n      role=\"status\"\n      class=\"overflow-hidden rounded-xl bg-white p-4 shadow-xl ring-1 ring-gray-950/10\"\n    >\n      <div class=\"flex items-start gap-3\">\n        <span\n          class=\"flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600 ring-1 ring-green-600/20 ring-inset\"\n          ><svg\n            aria-hidden=\"true\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n            fill=\"none\"\n            viewBox=\"0 0 24 24\"\n            stroke-width=\"1.5\"\n            stroke=\"currentColor\"\n            class=\"size-5\"\n          >\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m4.5 12.75 6 6 9-13.5\" /></svg\n        ></span>\n        <div class=\"min-w-0 flex-1\">\n          <p class=\"text-sm font-semibold text-gray-900\">Invoice sent</p>\n          <p class=\"mt-1 text-sm text-gray-600\">INV-0142 was emailed to accounts@northwind.co.</p>\n          <a\n            href=\"#\"\n            class=\"mt-2 inline-block rounded-sm text-sm font-medium text-green-700 underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900\"\n            >View invoice</a\n          >\n        </div>\n        <button\n          type=\"button\"\n          data-dismiss\n          class=\"-m-1 shrink-0 rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900\"\n        >\n          <span class=\"sr-only\">Dismiss</span>\n          <svg\n            aria-hidden=\"true\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n            fill=\"none\"\n            viewBox=\"0 0 24 24\"\n            stroke-width=\"1.5\"\n            stroke=\"currentColor\"\n            class=\"size-5\"\n          >\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6 18 18 6M6 6l12 12\" />\n          </svg>\n        </button>\n      </div>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "toasts"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-toggles-1",
    "friendlyId": "hyperui-application-toggles-1",
    "title": "Base (HyperUI)",
    "author": "hyperui",
    "category": "Toggles",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.782Z",
    "html": "<div class=\"flex justify-center p-6\">\n<label\n      for=\"AcceptConditions\"\n      class=\"relative block h-8 w-14 rounded-full bg-gray-300 transition-colors [-webkit-tap-highlight-color:transparent] has-checked:bg-green-500\"\n    >\n      <input\n        type=\"checkbox\"\n        id=\"AcceptConditions\"\n        aria-label=\"Accept conditions\"\n        class=\"peer sr-only\"\n      />\n\n      <span\n        class=\"absolute inset-y-0 start-0 m-1 size-6 rounded-full bg-white transition-[inset-inline-start] peer-checked:start-6\"\n      ></span>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "toggles"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-marketing-blog-cards-1",
    "friendlyId": "hyperui-marketing-blog-cards-1",
    "title": "Image with author (HyperUI)",
    "author": "hyperui",
    "category": "Cards",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:29.073Z",
    "html": "<div class=\"mx-auto max-w-md p-6\">\n<article\n      class=\"relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600\"\n    >\n      <img\n        alt=\"\"\n        src=\"https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1160\"\n        class=\"aspect-video w-full object-cover\"\n      />\n      <div class=\"p-5\">\n        <p class=\"text-sm font-medium text-indigo-600\">Planning</p>\n        <h3 class=\"mt-1 text-lg font-semibold text-gray-900\">\n          <a href=\"#\" class=\"after:absolute after:inset-0 focus-visible:outline-none\"\n            >Five ways to run a calmer weekly planning meeting</a\n          >\n        </h3>\n        <p class=\"mt-2 line-clamp-3 text-sm/relaxed text-gray-600\">\n          Short agendas, written updates and one clear decision per meeting. The format that gave\n          our team back three hours a week.\n        </p>\n        <div class=\"mt-5\">\n          <div class=\"flex items-center gap-3\">\n            <img\n              alt=\"\"\n              src=\"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160&h=160\"\n              class=\"size-8 rounded-full object-cover\"\n            />\n            <div class=\"text-sm\">\n              <p class=\"font-medium text-gray-900\">Amara Okafor</p>\n              <p class=\"text-gray-500\">\n                <time datetime=\"2026-02-10\">10 Feb 2026</time> · 6 min read\n              </p>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "marketing",
      "blog-cards"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-button-groups-2",
    "friendlyId": "hyperui-application-button-groups-2",
    "title": "Icons (HyperUI)",
    "author": "hyperui",
    "category": "Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:24.409Z",
    "html": "<div class=\"flex justify-center p-6\">\n<div class=\"inline-flex\">\n      <button\n        class=\"rounded-s-sm border border-gray-200 px-3 py-2 text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-auto disabled:opacity-50\"\n        aria-label=\"View\"\n      >\n        <svg\n          aria-hidden=\"true\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n          fill=\"none\"\n          viewBox=\"0 0 24 24\"\n          stroke-width=\"1.5\"\n          stroke=\"currentColor\"\n          class=\"size-5\"\n        >\n          <path\n            stroke-linecap=\"round\"\n            stroke-linejoin=\"round\"\n            d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z\"\n          />\n          <path\n            stroke-linecap=\"round\"\n            stroke-linejoin=\"round\"\n            d=\"M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\"\n          />\n        </svg>\n      </button>\n\n      <button\n        class=\"-ms-px border border-gray-200 px-3 py-2 text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-auto disabled:opacity-50\"\n        aria-label=\"Edit\"\n      >\n        <svg\n          aria-hidden=\"true\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n          fill=\"none\"\n          viewBox=\"0 0 24 24\"\n          stroke-width=\"1.5\"\n          stroke=\"currentColor\"\n          class=\"size-5\"\n        >\n          <path\n            stroke-linecap=\"round\"\n            stroke-linejoin=\"round\"\n            d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125\"\n          />\n        </svg>\n      </button>\n\n      <button\n        class=\"-ms-px rounded-e-sm border border-gray-200 px-3 py-2 text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-auto disabled:opacity-50\"\n        aria-label=\"Delete\"\n      >\n        <svg\n          aria-hidden=\"true\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n          fill=\"none\"\n          viewBox=\"0 0 24 24\"\n          stroke-width=\"1.5\"\n          stroke=\"currentColor\"\n          class=\"size-5\"\n        >\n          <path\n            stroke-linecap=\"round\"\n            stroke-linejoin=\"round\"\n            d=\"m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0\"\n          />\n        </svg>\n      </button>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "button-groups"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-checkboxes-2",
    "friendlyId": "hyperui-application-checkboxes-2",
    "title": "Described (HyperUI)",
    "author": "hyperui",
    "category": "Checkboxes",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.165Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset>\n      <legend class=\"sr-only\">Checkboxes</legend>\n\n      <div class=\"flex flex-col items-start gap-3\">\n        <label for=\"Option1\" class=\"inline-flex items-start gap-3\">\n          <input\n            type=\"checkbox\"\n            class=\"my-0.5 size-5 rounded border-gray-300 shadow-sm\"\n            id=\"Option1\"\n          />\n\n          <div>\n            <span class=\"font-medium text-gray-700\"> Option 1 </span>\n\n            <p class=\"mt-0.5 text-sm text-gray-700\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n\n        <label for=\"Option2\" class=\"inline-flex items-start gap-3\">\n          <input\n            type=\"checkbox\"\n            class=\"my-0.5 size-5 rounded border-gray-300 shadow-sm\"\n            id=\"Option2\"\n          />\n\n          <div>\n            <span class=\"font-medium text-gray-700\"> Option 2 </span>\n\n            <p class=\"mt-0.5 text-sm text-gray-700\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n\n        <label for=\"Option3\" class=\"inline-flex items-start gap-3\">\n          <input\n            type=\"checkbox\"\n            class=\"my-0.5 size-5 rounded border-gray-300 shadow-sm\"\n            id=\"Option3\"\n          />\n\n          <div>\n            <span class=\"font-medium text-gray-700\"> Option 3 </span>\n\n            <p class=\"mt-0.5 text-sm text-gray-700\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n      </div>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "checkboxes"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-form-layouts-2",
    "friendlyId": "hyperui-application-form-layouts-2",
    "title": "Stacked cards (HyperUI)",
    "author": "hyperui",
    "category": "Forms",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.494Z",
    "html": "<div class=\"mx-auto max-w-4xl p-6\">\n<div class=\"space-y-6\">\n      <form\n        action=\"#\"\n        aria-labelledby=\"account-heading\"\n        class=\"rounded-lg border border-gray-200 bg-white\"\n      >\n        <div class=\"p-6\">\n          <h2 id=\"account-heading\" class=\"text-base font-semibold text-gray-900\">Account</h2>\n          <p class=\"mt-1 text-sm text-gray-600\">Your name and the email we send receipts to.</p>\n          <div class=\"mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2\">\n            <div>\n              <label for=\"account-name\" class=\"block text-sm font-medium text-gray-700\"\n                >Full name</label\n              >\n              <input\n                type=\"text\"\n                id=\"account-name\"\n                autocomplete=\"name\"\n                value=\"Priya Natarajan\"\n                class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n              />\n            </div>\n            <div>\n              <label for=\"account-email\" class=\"block text-sm font-medium text-gray-700\"\n                >Email address</label\n              >\n              <input\n                type=\"email\"\n                id=\"account-email\"\n                autocomplete=\"email\"\n                value=\"priya@orbitly.com\"\n                class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n              />\n            </div>\n          </div>\n        </div>\n        <div class=\"flex justify-end border-t border-gray-200 bg-gray-50 px-6 py-3\">\n          <button\n            type=\"submit\"\n            class=\"rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2\"\n          >\n            Save account\n          </button>\n        </div>\n      </form>\n      <form\n        action=\"#\"\n        aria-labelledby=\"password-heading\"\n        class=\"rounded-lg border border-gray-200 bg-white\"\n      >\n        <div class=\"p-6\">\n          <h2 id=\"password-heading\" class=\"text-base font-semibold text-gray-900\">Password</h2>\n          <p class=\"mt-1 text-sm text-gray-600\">Use at least 12 characters.</p>\n          <div class=\"mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2\">\n            <div class=\"sm:col-span-2\">\n              <label for=\"current-password\" class=\"block text-sm font-medium text-gray-700\"\n                >Current password</label\n              >\n              <input\n                type=\"password\"\n                id=\"current-password\"\n                autocomplete=\"current-password\"\n                class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n              />\n            </div>\n            <div>\n              <label for=\"new-password\" class=\"block text-sm font-medium text-gray-700\"\n                >New password</label\n              >\n              <input\n                type=\"password\"\n                id=\"new-password\"\n                autocomplete=\"new-password\"\n                aria-describedby=\"new-password-hint\"\n                class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n              />\n              <p id=\"new-password-hint\" class=\"mt-1 text-xs text-gray-600\">\n                At least 12 characters.\n              </p>\n            </div>\n            <div>\n              <label for=\"confirm-password\" class=\"block text-sm font-medium text-gray-700\"\n                >Confirm new password</label\n              >\n              <input\n                type=\"password\"\n                id=\"confirm-password\"\n                autocomplete=\"new-password\"\n                class=\"mt-1 w-full rounded-md border-gray-200 text-sm text-gray-900 shadow-xs\"\n              />\n            </div>\n          </div>\n        </div>\n        <div class=\"flex justify-end border-t border-gray-200 bg-gray-50 px-6 py-3\">\n          <button\n            type=\"submit\"\n            class=\"rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2\"\n          >\n            Update password\n          </button>\n        </div>\n      </form>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "form-layouts"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-inputs-10",
    "friendlyId": "hyperui-application-inputs-10",
    "title": "Native with tick marks (HyperUI)",
    "author": "hyperui",
    "category": "Inputs",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:26.168Z",
    "html": "<div class=\"mx-auto max-w-sm p-6\">\n<label for=\"maxVolume\">\n      <span class=\"block text-sm font-medium text-gray-900\">Max Volume</span>\n\n      <input\n        type=\"range\"\n        name=\"maxVolume\"\n        id=\"maxVolume\"\n        min=\"0\"\n        max=\"100\"\n        value=\"20\"\n        list=\"volumeTicks\"\n        class=\"mt-1 w-full\"\n      />\n\n      <datalist id=\"volumeTicks\">\n        <option value=\"0\"></option>\n        <option value=\"25\"></option>\n        <option value=\"50\"></option>\n        <option value=\"75\"></option>\n        <option value=\"100\"></option>\n      </datalist>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "inputs"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-loaders-2",
    "friendlyId": "hyperui-application-loaders-2",
    "title": "Spinner with text (HyperUI)",
    "author": "hyperui",
    "category": "Loaders",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.184Z",
    "html": "<div class=\"flex min-h-screen items-center justify-center p-6\">\n<div class=\"text-center\" role=\"status\">\n      <svg\n        class=\"mx-auto size-8 animate-spin text-indigo-600\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n        fill=\"none\"\n        viewBox=\"0 0 24 24\"\n        aria-hidden=\"true\"\n      >\n        <circle\n          class=\"opacity-25\"\n          cx=\"12\"\n          cy=\"12\"\n          r=\"10\"\n          stroke=\"currentColor\"\n          stroke-width=\"4\"\n        ></circle>\n\n        <path\n          class=\"opacity-75\"\n          fill=\"currentColor\"\n          d=\"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z\"\n        ></path>\n      </svg>\n\n      <p class=\"mt-4 font-medium text-gray-700\">Loading...</p>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "loaders"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-radio-groups-2",
    "friendlyId": "hyperui-application-radio-groups-2",
    "title": "Base with input (HyperUI)",
    "author": "hyperui",
    "category": "Radio Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.843Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset class=\"space-y-3\">\n      <legend class=\"sr-only\">Delivery</legend>\n\n      <div>\n        <label\n          for=\"DeliveryStandard\"\n          class=\"flex items-center justify-between gap-4 rounded border border-gray-300 bg-white p-3 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50 has-checked:border-blue-600 has-checked:ring-1 has-checked:ring-blue-600\"\n        >\n          <div>\n            <p class=\"text-gray-700\">Standard</p>\n\n            <p class=\"text-gray-900\">Free</p>\n          </div>\n\n          <input\n            type=\"radio\"\n            name=\"DeliveryOption\"\n            value=\"DeliveryStandard\"\n            id=\"DeliveryStandard\"\n            class=\"size-5 border-gray-300\"\n            checked\n          />\n        </label>\n      </div>\n\n      <div>\n        <label\n          for=\"DeliveryPriority\"\n          class=\"flex items-center justify-between gap-4 rounded border border-gray-300 bg-white p-3 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50 has-checked:border-blue-600 has-checked:ring-1 has-checked:ring-blue-600\"\n        >\n          <div>\n            <p class=\"text-gray-700\">Next Day</p>\n\n            <p class=\"text-gray-900\">£9.99</p>\n          </div>\n\n          <input\n            type=\"radio\"\n            name=\"DeliveryOption\"\n            value=\"DeliveryPriority\"\n            id=\"DeliveryPriority\"\n            class=\"size-5 border-gray-300\"\n          />\n        </label>\n      </div>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "radio-groups"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-toasts-2",
    "friendlyId": "hyperui-application-toasts-2",
    "title": "Error with retry (HyperUI)",
    "author": "hyperui",
    "category": "Notifications",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.154Z",
    "html": "<div class=\"ml-auto max-w-md p-6\">\n<div\n      data-toast\n      role=\"alert\"\n      class=\"overflow-hidden rounded-xl bg-white p-4 shadow-xl ring-1 ring-gray-950/10\"\n    >\n      <div class=\"flex items-start gap-3\">\n        <span\n          class=\"flex size-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 ring-1 ring-red-600/20 ring-inset\"\n          ><svg\n            aria-hidden=\"true\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n            fill=\"none\"\n            viewBox=\"0 0 24 24\"\n            stroke-width=\"1.5\"\n            stroke=\"currentColor\"\n            class=\"size-5\"\n          >\n            <path\n              stroke-linecap=\"round\"\n              stroke-linejoin=\"round\"\n              d=\"M12 9v3.75m0 3.75h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\"\n            /></svg\n        ></span>\n        <div class=\"min-w-0 flex-1\">\n          <p class=\"text-sm font-semibold text-gray-900\">Payment failed</p>\n          <p class=\"mt-1 text-sm text-gray-600\">\n            Your card was declined. Try again or use a different card.\n          </p>\n          <div class=\"mt-3 flex gap-2\">\n            <button\n              type=\"button\"\n              data-retry\n              class=\"inline-flex items-center gap-1.5 rounded-md bg-red-600 px-2.5 py-1.5 text-sm/none font-medium text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-wait disabled:opacity-70\"\n            >\n              <span data-retry-spinner hidden\n                ><svg\n                  aria-hidden=\"true\"\n                  xmlns=\"http://www.w3.org/2000/svg\"\n                  fill=\"none\"\n                  viewBox=\"0 0 24 24\"\n                  stroke-width=\"2\"\n                  stroke=\"currentColor\"\n                  class=\"size-4 animate-spin motion-reduce:animate-none\"\n                >\n                  <path\n                    stroke-linecap=\"round\"\n                    stroke-linejoin=\"round\"\n                    d=\"M12 3a9 9 0 1 0 9 9\"\n                  /></svg\n              ></span>\n              <span data-retry-label>Try again</span>\n            </button>\n            <button\n              type=\"button\"\n              class=\"rounded-md px-2.5 py-1.5 text-sm/none font-medium text-gray-700 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900\"\n            >\n              Change card\n            </button>\n          </div>\n        </div>\n        <button\n          type=\"button\"\n          data-dismiss\n          class=\"-m-1 shrink-0 rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900\"\n        >\n          <span class=\"sr-only\">Dismiss</span>\n          <svg\n            aria-hidden=\"true\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n            fill=\"none\"\n            viewBox=\"0 0 24 24\"\n            stroke-width=\"1.5\"\n            stroke=\"currentColor\"\n            class=\"size-5\"\n          >\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6 18 18 6M6 6l12 12\" />\n          </svg>\n        </button>\n      </div>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "toasts"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-toggles-2",
    "friendlyId": "hyperui-application-toggles-2",
    "title": "Base with icon (HyperUI)",
    "author": "hyperui",
    "category": "Toggles",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.776Z",
    "html": "<div class=\"flex justify-center p-6\">\n<label\n      for=\"AcceptConditions\"\n      class=\"group relative block h-8 w-14 rounded-full bg-gray-300 transition-colors [-webkit-tap-highlight-color:transparent] has-checked:bg-green-500\"\n    >\n      <input\n        type=\"checkbox\"\n        id=\"AcceptConditions\"\n        aria-label=\"Accept conditions\"\n        class=\"peer sr-only\"\n      />\n\n      <span\n        class=\"absolute inset-y-0 start-0 m-1 grid size-6 place-content-center rounded-full bg-white text-gray-700 transition-[inset-inline-start] peer-checked:start-6 peer-checked:*:first:hidden *:last:hidden peer-checked:*:last:block\"\n      >\n        <svg\n          aria-hidden=\"true\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n          fill=\"none\"\n          viewBox=\"0 0 24 24\"\n          stroke-width=\"1.5\"\n          stroke=\"currentColor\"\n          class=\"size-4\"\n        >\n          <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6 18 18 6M6 6l12 12\" />\n        </svg>\n\n        <svg\n          aria-hidden=\"true\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n          fill=\"none\"\n          viewBox=\"0 0 24 24\"\n          stroke-width=\"1.5\"\n          stroke=\"currentColor\"\n          class=\"size-4\"\n        >\n          <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m4.5 12.75 6 6 9-13.5\" />\n        </svg>\n      </span>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "toggles"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-marketing-blog-cards-2",
    "friendlyId": "hyperui-marketing-blog-cards-2",
    "title": "Horizontal (HyperUI)",
    "author": "hyperui",
    "category": "Cards",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:29.054Z",
    "html": "<div class=\"mx-auto max-w-2xl p-6\">\n<article\n      class=\"relative flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600 sm:flex-row\"\n    >\n      <img\n        alt=\"\"\n        src=\"https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1160\"\n        class=\"aspect-video w-full object-cover sm:aspect-auto sm:w-48 sm:shrink-0\"\n      />\n      <div class=\"p-5\">\n        <p class=\"text-sm font-medium text-indigo-600\">Research</p>\n        <h3 class=\"mt-1 text-lg font-semibold text-gray-900\">\n          <a href=\"#\" class=\"after:absolute after:inset-0 focus-visible:outline-none\"\n            >What we learned from 1,000 customer interviews</a\n          >\n        </h3>\n        <p class=\"mt-2 line-clamp-2 text-sm/relaxed text-gray-600\">\n          We spent a year asking customers how they plan their work. The answers changed what we\n          build next.\n        </p>\n        <p class=\"mt-4 text-sm text-gray-500\">\n          <time datetime=\"2026-01-28\">28 Jan 2026</time> · 8 min read\n        </p>\n      </div>\n    </article>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "marketing",
      "blog-cards"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-buttons-5",
    "friendlyId": "hyperui-neobrutalism-buttons-5",
    "title": "Double border (HyperUI)",
    "author": "hyperui",
    "category": "Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:24.899Z",
    "html": "<div class=\"flex justify-center p-6\">\n<a\n      class=\"border-2 border-black bg-white px-5 py-3 font-semibold text-black ring-2 ring-black ring-offset-2 ring-offset-yellow-300 hover:bg-yellow-200 focus:ring-2 focus:ring-yellow-300 focus:outline-hidden\"\n      href=\"#\"\n    >\n      Click Here\n    </a>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "buttons"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-cards-4",
    "friendlyId": "hyperui-neobrutalism-cards-4",
    "title": "Retro window (HyperUI)",
    "author": "hyperui",
    "category": "Cards",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:29.840Z",
    "html": "<div class=\"mx-auto max-w-md p-6\">\n<article\n      class=\"border-2 border-black bg-white text-black shadow-[4px_4px_0_0,8px_8px_0_0] shadow-black\"\n    >\n      <div class=\"bg-yellow-200 p-3\">\n        <div class=\"flex items-center justify-between\">\n          <strong class=\"text-xs/none font-bold uppercase\">System Message</strong>\n\n          <div class=\"flex gap-1\">\n            <div class=\"size-3 border-2 border-black bg-white\"></div>\n            <div class=\"size-3 border-2 border-black bg-white\"></div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"border-t-2 border-black p-4 sm:p-6\">\n        <h3 class=\"text-lg font-semibold\">Retro Window</h3>\n\n        <p class=\"mt-2 text-sm text-pretty\">\n          Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam nihil, sit quod quos\n          quibusdam quam ducimus dolore necessitatibus delectus perspiciatis.\n        </p>\n      </div>\n    </article>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "cards"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-toggles-4",
    "friendlyId": "hyperui-application-toggles-4",
    "title": "Apple (HyperUI)",
    "author": "hyperui",
    "category": "Toggles",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.780Z",
    "html": "<div class=\"flex justify-center p-6\">\n<label\n      for=\"AcceptConditions\"\n      class=\"relative block h-8 w-14 rounded-full bg-gray-300 transition-colors [-webkit-tap-highlight-color:transparent] has-checked:bg-blue-500\"\n    >\n      <input\n        type=\"checkbox\"\n        id=\"AcceptConditions\"\n        aria-label=\"Accept conditions\"\n        class=\"peer sr-only\"\n      />\n\n      <span\n        class=\"absolute inset-y-0 start-0 m-1 size-6 rounded-full bg-gray-300 ring-[6px] ring-white transition-all ring-inset peer-checked:start-8 peer-checked:w-2 peer-checked:bg-white peer-checked:ring-transparent\"\n      >\n      </span>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "toggles"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-selects-3",
    "friendlyId": "hyperui-neobrutalism-selects-3",
    "title": "Datalist (HyperUI)",
    "author": "hyperui",
    "category": "Inputs",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:26.917Z",
    "html": "<div class=\"mx-auto max-w-xs p-6\">\n<label for=\"Headline\" class=\"text-black\">\n      <span class=\"text-sm font-semibold\"> Headliner </span>\n\n      <div class=\"relative\">\n        <input\n          type=\"text\"\n          id=\"Headline\"\n          list=\"HeadlineList\"\n          placeholder=\"Please select\"\n          class=\"mt-0.5 w-full border-2 border-black bg-white placeholder-black shadow-[4px_4px_0_0] shadow-black focus:ring-2 focus:ring-yellow-300 sm:text-sm [&::-webkit-calendar-picker-indicator]:opacity-0\"\n        />\n\n        <span class=\"absolute inset-y-0 end-0 grid w-8 place-content-center\">\n          <svg\n            aria-hidden=\"true\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n            viewBox=\"0 0 16 16\"\n            fill=\"currentColor\"\n            class=\"size-4\"\n          >\n            <path\n              fill-rule=\"evenodd\"\n              d=\"M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z\"\n              clip-rule=\"evenodd\"\n            />\n          </svg>\n        </span>\n      </div>\n\n      <datalist name=\"Headline\" id=\"HeadlineList\">\n        <option value=\"JM\">John Mayer</option>\n        <option value=\"SRV\">Stevie Ray Vaughn</option>\n        <option value=\"JH\">Jimi Hendrix</option>\n        <option value=\"BBK\">B.B King</option>\n        <option value=\"AK\">Albert King</option>\n        <option value=\"BG\">Buddy Guy</option>\n        <option value=\"EC\">Eric Clapton</option>\n      </datalist>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "selects"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-checkboxes-3",
    "friendlyId": "hyperui-neobrutalism-checkboxes-3",
    "title": "Grouped (HyperUI)",
    "author": "hyperui",
    "category": "Checkboxes",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.166Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset>\n      <legend class=\"sr-only\">Checkboxes</legend>\n\n      <div\n        class=\"flex flex-col items-start divide-y-2 divide-black border-2 border-black bg-white shadow-[4px_4px_0_0] shadow-black\"\n      >\n        <label\n          for=\"Option1\"\n          class=\"inline-flex items-start gap-3 p-4 focus-within:bg-yellow-200 hover:bg-yellow-200\"\n        >\n          <input\n            type=\"checkbox\"\n            class=\"size-6 border-2 border-black bg-white shadow-[2px_2px_0_0] shadow-black checked:bg-black focus:ring-2 focus:ring-black\"\n            id=\"Option1\"\n          />\n\n          <div class=\"text-black\">\n            <strong class=\"font-semibold\"> Option 1 </strong>\n\n            <p class=\"mt-0.5 text-sm text-pretty\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n\n        <label\n          for=\"Option2\"\n          class=\"inline-flex items-start gap-3 p-4 focus-within:bg-yellow-200 hover:bg-yellow-200\"\n        >\n          <input\n            type=\"checkbox\"\n            class=\"size-6 border-2 border-black bg-white shadow-[2px_2px_0_0] shadow-black checked:bg-black focus:ring-2 focus:ring-black\"\n            id=\"Option2\"\n          />\n\n          <div class=\"text-black\">\n            <strong class=\"font-semibold\"> Option 2 </strong>\n\n            <p class=\"mt-0.5 text-sm text-pretty\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n\n        <label\n          for=\"Option3\"\n          class=\"inline-flex items-start gap-3 p-4 focus-within:bg-yellow-200 hover:bg-yellow-200\"\n        >\n          <input\n            type=\"checkbox\"\n            class=\"size-6 border-2 border-black bg-white shadow-[2px_2px_0_0] shadow-black checked:bg-black focus:ring-2 focus:ring-black\"\n            id=\"Option3\"\n          />\n\n          <div class=\"text-black\">\n            <strong class=\"font-semibold\"> Option 3 </strong>\n\n            <p class=\"mt-0.5 text-sm text-pretty\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n      </div>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "checkboxes"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-progress-bars-3",
    "friendlyId": "hyperui-neobrutalism-progress-bars-3",
    "title": "Status (HyperUI)",
    "author": "hyperui",
    "category": "Loaders",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.528Z",
    "html": "<div class=\"mx-auto max-w-md p-6\">\n<div\n      role=\"progressbar\"\n      aria-valuenow=\"75\"\n      aria-valuemin=\"0\"\n      aria-valuemax=\"100\"\n      aria-labelledby=\"UpdatingLabel\"\n    >\n      <div class=\"flex justify-between gap-4 text-black\">\n        <span id=\"UpdatingLabel\" class=\"text-sm font-semibold\">Updating</span>\n\n        <span class=\"text-sm font-semibold\">75%</span>\n      </div>\n\n      <div class=\"mt-2 w-full border-2 border-black bg-white p-1 shadow-[2px_2px_0_0] shadow-black\">\n        <div class=\"h-3 bg-green-600\" style=\"width: 75%\"></div>\n      </div>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "progress-bars"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-marketing-newsletter-signup-4",
    "friendlyId": "hyperui-marketing-newsletter-signup-4",
    "title": "Dark panel with benefits (HyperUI)",
    "author": "hyperui",
    "category": "Forms",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.876Z",
    "html": "<div class=\"mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8\">\n      <div\n        class=\"rounded-2xl bg-gray-950 px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-16\"\n      >\n        <div class=\"max-w-xl\">\n          <h2 class=\"text-2xl font-semibold text-balance text-white sm:text-3xl\">\n            Hear about new releases first\n          </h2>\n\n          <ul class=\"mt-6 space-y-3 text-gray-300\">\n            <li class=\"flex gap-3\">\n              <svg\n                viewBox=\"0 0 20 20\"\n                fill=\"currentColor\"\n                class=\"mt-0.5 size-5 shrink-0 text-emerald-400\"\n                aria-hidden=\"true\"\n              >\n                <path\n                  fill-rule=\"evenodd\"\n                  d=\"M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z\"\n                  clip-rule=\"evenodd\"\n                />\n              </svg>\n\n              Early access to every new feature\n            </li>\n\n            <li class=\"flex gap-3\">\n              <svg\n                viewBox=\"0 0 20 20\"\n                fill=\"currentColor\"\n                class=\"mt-0.5 size-5 shrink-0 text-emerald-400\"\n                aria-hidden=\"true\"\n              >\n                <path\n                  fill-rule=\"evenodd\"\n                  d=\"M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z\"\n                  clip-rule=\"evenodd\"\n                />\n              </svg>\n\n              Release notes written by the people who built it\n            </li>\n\n            <li class=\"flex gap-3\">\n              <svg\n                viewBox=\"0 0 20 20\"\n                fill=\"currentColor\"\n                class=\"mt-0.5 size-5 shrink-0 text-emerald-400\"\n                aria-hidden=\"true\"\n              >\n                <path\n                  fill-rule=\"evenodd\"\n                  d=\"M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z\"\n                  clip-rule=\"evenodd\"\n                />\n              </svg>\n\n              A yearly discount for subscribers\n            </li>\n          </ul>\n        </div>\n\n        <form action=\"#\" class=\"mt-8 w-full max-w-md lg:mt-0\">\n          <label for=\"Email\" class=\"block text-sm font-medium text-white\">Email address</label>\n\n          <div class=\"mt-2 flex flex-col gap-3 sm:flex-row\">\n            <input\n              type=\"email\"\n              id=\"Email\"\n              name=\"email\"\n              autocomplete=\"email\"\n              required\n              placeholder=\"you@company.com\"\n              aria-describedby=\"EmailHelp\"\n              class=\"h-12 w-full rounded-md border-transparent bg-white text-gray-900 shadow-sm\"\n            />\n\n            <button\n              type=\"submit\"\n              class=\"h-12 rounded-md bg-indigo-500 px-6 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-white\"\n            >\n              Sign up\n            </button>\n          </div>\n\n          <p id=\"EmailHelp\" class=\"mt-3 text-sm text-gray-300\">\n            One email a month. Unsubscribe any time.\n          </p>\n        </form>\n      </div>\n    </div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "marketing",
      "newsletter-signup"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-radio-groups-3",
    "friendlyId": "hyperui-application-radio-groups-3",
    "title": "Color variant (HyperUI)",
    "author": "hyperui",
    "category": "Radio Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.830Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset class=\"flex flex-wrap gap-3\">\n      <legend class=\"sr-only\">Color</legend>\n\n      <label\n        for=\"ColorBlack\"\n        class=\"block size-8 rounded-full bg-black shadow-sm has-checked:ring-2 has-checked:ring-black has-checked:ring-offset-2\"\n      >\n        <input\n          type=\"radio\"\n          name=\"ColorOption\"\n          value=\"ColorBlack\"\n          id=\"ColorBlack\"\n          class=\"sr-only\"\n          checked\n        />\n\n        <span class=\"sr-only\">Black</span>\n      </label>\n\n      <label\n        for=\"ColorRed\"\n        class=\"block size-8 rounded-full bg-red-500 shadow-sm has-checked:ring-2 has-checked:ring-red-500 has-checked:ring-offset-2\"\n      >\n        <input type=\"radio\" name=\"ColorOption\" value=\"ColorRed\" id=\"ColorRed\" class=\"sr-only\" />\n\n        <span class=\"sr-only\">Red</span>\n      </label>\n\n      <label\n        for=\"ColorBlue\"\n        class=\"block size-8 rounded-full bg-blue-500 shadow-sm has-checked:ring-2 has-checked:ring-blue-500 has-checked:ring-offset-2\"\n      >\n        <input type=\"radio\" name=\"ColorOption\" value=\"ColorBlue\" id=\"ColorBlue\" class=\"sr-only\" />\n\n        <span class=\"sr-only\">Blue</span>\n      </label>\n\n      <label\n        for=\"ColorGold\"\n        class=\"block size-8 rounded-full bg-amber-500 shadow-sm has-checked:ring-2 has-checked:ring-amber-500 has-checked:ring-offset-2\"\n      >\n        <input type=\"radio\" name=\"ColorOption\" value=\"ColorGold\" id=\"ColorGold\" class=\"sr-only\" />\n\n        <span class=\"sr-only\">Gold</span>\n      </label>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "radio-groups"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "uiv-913172",
    "title": "funny-panther-79",
    "author": "vinodjangid07",
    "category": "Tooltips",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-09-11T00:00:00Z",
    "html": "<button class=\"faq-button\">\n  <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 512\">\n    <path\n      d=\"M80 160c0-35.3 28.7-64 64-64h32c35.3 0 64 28.7 64 64v3.6c0 21.8-11.1 42.1-29.4 53.8l-42.2 27.1c-25.2 16.2-40.4 44.1-40.4 74V320c0 17.7 14.3 32 32 32s32-14.3 32-32v-1.4c0-8.2 4.2-15.8 11-20.2l42.2-27.1c36.6-23.6 58.8-64.1 58.8-107.7V160c0-70.7-57.3-128-128-128H144C73.3 32 16 89.3 16 160c0 17.7 14.3 32 32 32s32-14.3 32-32zm80 320a40 40 0 1 0 0-80 40 40 0 1 0 0 80z\"\n    ></path>\n  </svg>\n  <span class=\"tooltip\">FAQ</span>\n</button>\n",
    "css": ".faq-button {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  border: none;\n  background-color: #ffe53b;\n  background-image: linear-gradient(147deg, #ffe53b 0%, #ff2525 74%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  box-shadow: 0px 10px 10px rgba(0, 0, 0, 0.151);\n  position: relative;\n}\n.faq-button svg {\n  height: 1.5em;\n  fill: white;\n}\n.faq-button:hover svg {\n  animation: jello-vertical 0.7s both;\n}\n@keyframes jello-vertical {\n  0% {\n    transform: scale3d(1, 1, 1);\n  }\n  30% {\n    transform: scale3d(0.75, 1.25, 1);\n  }\n  40% {\n    transform: scale3d(1.25, 0.75, 1);\n  }\n  50% {\n    transform: scale3d(0.85, 1.15, 1);\n  }\n  65% {\n    transform: scale3d(1.05, 0.95, 1);\n  }\n  75% {\n    transform: scale3d(0.95, 1.05, 1);\n  }\n  100% {\n    transform: scale3d(1, 1, 1);\n  }\n}\n\n.tooltip {\n  position: absolute;\n  top: -20px;\n  opacity: 0;\n  background-color: #ffe53b;\n  background-image: linear-gradient(147deg, #ffe53b 0%, #ff2525 74%);\n  color: white;\n  padding: 5px 10px;\n  border-radius: 5px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition-duration: 0.2s;\n  pointer-events: none;\n  letter-spacing: 0.5px;\n}\n\n.tooltip::before {\n  position: absolute;\n  content: \"\";\n  width: 10px;\n  height: 10px;\n  background-color: #ff2525;\n  background-size: 1000%;\n  background-position: center;\n  transform: rotate(45deg);\n  bottom: -15%;\n  transition-duration: 0.3s;\n}\n\n.faq-button:hover .tooltip {\n  top: -40px;\n  opacity: 1;\n  transition-duration: 0.3s;\n}\n"
  },
  {
    "id": "uiv-333178",
    "title": "soft-fox-100",
    "author": "uiverse-astronaut",
    "category": "Patterns",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-09-11T00:00:00Z",
    "html": "<div class=\"container\"></div>",
    "css": ".container {\n  width: 100%;\n  height: 100%;\n  /* Add your background pattern here */\n  background-color: #e5e5f7;\n  background-image: radial-gradient(#444cf7 10%, transparent 10%),\n                      radial-gradient(#444cf7 10%, transparent 10%);\n  background-size: 100px 100px;\n  background-position: 0 0, 50px 50px;\n}"
  },
  {
    "id": "hui-hyperui-neobrutalism-alerts-3",
    "friendlyId": "hyperui-neobrutalism-alerts-3",
    "title": "Error (HyperUI)",
    "author": "hyperui",
    "category": "Notifications",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.511Z",
    "html": "<div class=\"mx-auto max-w-md p-6\">\n<div\n      role=\"alert\"\n      class=\"border-2 bg-red-100 p-4 text-red-900 shadow-[4px_4px_0_0] shadow-black\"\n    >\n      <div class=\"flex items-start gap-3\">\n        <svg\n          aria-hidden=\"true\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n          viewBox=\"0 0 16 16\"\n          fill=\"currentColor\"\n          class=\"mt-0.5 size-4\"\n        >\n          <path\n            fill-rule=\"evenodd\"\n            d=\"M6.701 2.25c.577-1 2.02-1 2.598 0l5.196 9a1.5 1.5 0 0 1-1.299 2.25H2.804a1.5 1.5 0 0 1-1.3-2.25l5.197-9ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 1 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z\"\n            clip-rule=\"evenodd\"\n          />\n        </svg>\n\n        <strong class=\"block flex-1 leading-tight font-semibold\">\n          <span class=\"sr-only\">Error: </span>\n          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, eos!\n        </strong>\n      </div>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "alerts"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-buttons-4",
    "friendlyId": "hyperui-neobrutalism-buttons-4",
    "title": "Underlined (HyperUI)",
    "author": "hyperui",
    "category": "Buttons",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:24.842Z",
    "html": "<div class=\"flex justify-center p-6\">\n<a\n      class=\"relative bg-white px-5 py-3 font-semibold text-black after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-black hover:text-white hover:after:h-full focus:ring-2 focus:ring-yellow-300 focus:outline-hidden\"\n      href=\"#\"\n    >\n      <span class=\"relative z-10\"> Click Here </span>\n    </a>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "buttons"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-cards-3",
    "friendlyId": "hyperui-neobrutalism-cards-3",
    "title": "Base dashed (HyperUI)",
    "author": "hyperui",
    "category": "Cards",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:29.791Z",
    "html": "<div class=\"mx-auto max-w-md p-6\">\n<div class=\"group/card relative\">\n      <span class=\"absolute inset-0 border-2 border-dashed border-black bg-white\"></span>\n\n      <a\n        href=\"#\"\n        class=\"group/link relative flex h-72 flex-col justify-end border-2 border-black bg-white p-4 text-black group-hover/card:-translate-2 after:absolute hover:bg-yellow-200 focus:ring-2 focus:ring-yellow-300 focus:outline-hidden sm:p-6\"\n      >\n        <span class=\"inline-flex items-center gap-1.5\">\n          <svg\n            aria-hidden=\"true\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n            viewBox=\"0 0 16 16\"\n            fill=\"currentColor\"\n            class=\"size-4\"\n          >\n            <path\n              fill-rule=\"evenodd\"\n              d=\"M4 1.75a.75.75 0 0 1 1.5 0V3h5V1.75a.75.75 0 0 1 1.5 0V3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2V1.75ZM4.5 6a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-7Z\"\n              clip-rule=\"evenodd\"\n            />\n          </svg>\n\n          <time datetime=\"2025-04-01\" class=\"text-xs/none font-semibold uppercase\">\n            April 1, 2025\n          </time>\n        </span>\n\n        <h3 class=\"mt-1 text-xl font-semibold\">\n          How I built my first website with Nuxt, Tailwind CSS and Vercel\n        </h3>\n\n        <p class=\"mt-2 line-clamp-2 hidden text-pretty group-hover/link:block\">\n          Lorem ipsum dolor sit, amet consectetur adipisicing elit. At velit illum provident a, ipsa\n          maiores deleniti consectetur nobis et eaque.\n        </p>\n      </a>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "cards"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-application-toggles-3",
    "friendlyId": "hyperui-application-toggles-3",
    "title": "Material (HyperUI)",
    "author": "hyperui",
    "category": "Toggles",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:28.776Z",
    "html": "<div class=\"flex justify-center p-6\">\n<label\n      for=\"AcceptConditions\"\n      class=\"relative block h-8 w-12 [-webkit-tap-highlight-color:transparent]\"\n    >\n      <input\n        type=\"checkbox\"\n        id=\"AcceptConditions\"\n        aria-label=\"Accept conditions\"\n        class=\"peer sr-only\"\n      />\n\n      <span class=\"absolute inset-0 m-auto h-2 rounded-full bg-gray-300\"></span>\n\n      <span\n        class=\"absolute inset-y-0 start-0 m-auto size-6 rounded-full bg-gray-500 transition-[inset-inline-start] peer-checked:start-6 peer-checked:*:scale-0\"\n      >\n        <span class=\"absolute inset-0 m-auto size-4 rounded-full bg-gray-200 transition-transform\">\n        </span>\n      </span>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "application",
      "toggles"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-selects-2",
    "friendlyId": "hyperui-neobrutalism-selects-2",
    "title": "Option groups (HyperUI)",
    "author": "hyperui",
    "category": "Inputs",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:26.893Z",
    "html": "<div class=\"mx-auto max-w-xs p-6\">\n<label for=\"Headline\" class=\"text-black\">\n      <span class=\"text-sm font-semibold\"> Headliner </span>\n\n      <select\n        name=\"Headline\"\n        id=\"Headline\"\n        class=\"mt-0.5 w-full border-2 border-black bg-white placeholder-black shadow-[4px_4px_0_0] shadow-black focus:ring-2 focus:ring-yellow-300 sm:text-sm\"\n      >\n        <option value=\"\">Please select</option>\n\n        <optgroup label=\"A\">\n          <option value=\"AK\">Albert King</option>\n        </optgroup>\n\n        <optgroup label=\"B\">\n          <option value=\"BBK\">B.B King</option>\n          <option value=\"BG\">Buddy Guy</option>\n        </optgroup>\n\n        <optgroup label=\"E\">\n          <option value=\"EC\">Eric Clapton</option>\n        </optgroup>\n\n        <optgroup label=\"J\">\n          <option value=\"JM\">John Mayer</option>\n          <option value=\"JH\">Jimi Hendrix</option>\n        </optgroup>\n\n        <optgroup label=\"S\">\n          <option value=\"SRV\">Stevie Ray Vaughn</option>\n        </optgroup>\n      </select>\n    </label>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "selects"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-checkboxes-2",
    "friendlyId": "hyperui-neobrutalism-checkboxes-2",
    "title": "Base with description (HyperUI)",
    "author": "hyperui",
    "category": "Checkboxes",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.209Z",
    "html": "<div class=\"mx-auto max-w-lg p-6\">\n<fieldset>\n      <legend class=\"sr-only\">Checkboxes</legend>\n\n      <div class=\"flex flex-col items-start gap-3\">\n        <label for=\"Option1\" class=\"inline-flex items-start gap-3 text-black\">\n          <input\n            type=\"checkbox\"\n            class=\"size-6 border-2 border-black bg-white shadow-[2px_2px_0_0] shadow-black checked:bg-black focus:ring-2 focus:ring-black\"\n            id=\"Option1\"\n          />\n\n          <div>\n            <strong class=\"font-semibold\"> Option 1 </strong>\n\n            <p class=\"mt-0.5 text-sm text-pretty\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n\n        <label for=\"Option2\" class=\"inline-flex items-start gap-3 text-black\">\n          <input\n            type=\"checkbox\"\n            class=\"size-6 border-2 border-black bg-white shadow-[2px_2px_0_0] shadow-black checked:bg-black focus:ring-2 focus:ring-black\"\n            id=\"Option2\"\n          />\n\n          <div>\n            <strong class=\"font-semibold\"> Option 2 </strong>\n\n            <p class=\"mt-0.5 text-sm text-pretty\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n\n        <label for=\"Option3\" class=\"inline-flex items-start gap-3 text-black\">\n          <input\n            type=\"checkbox\"\n            class=\"size-6 border-2 border-black bg-white shadow-[2px_2px_0_0] shadow-black checked:bg-black focus:ring-2 focus:ring-black\"\n            id=\"Option3\"\n          />\n\n          <div>\n            <strong class=\"font-semibold\"> Option 3 </strong>\n\n            <p class=\"mt-0.5 text-sm text-pretty\">\n              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, distinctio.\n            </p>\n          </div>\n        </label>\n      </div>\n    </fieldset>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "checkboxes"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-neobrutalism-progress-bars-2",
    "friendlyId": "hyperui-neobrutalism-progress-bars-2",
    "title": "Striped (HyperUI)",
    "author": "hyperui",
    "category": "Loaders",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:27.531Z",
    "html": "<div class=\"mx-auto max-w-md p-6\">\n<div\n      role=\"progressbar\"\n      aria-valuenow=\"25\"\n      aria-valuemin=\"0\"\n      aria-valuemax=\"100\"\n      aria-label=\"Progress\"\n    >\n      <div class=\"w-full border-2 border-black bg-white p-1 shadow-[2px_2px_0_0] shadow-black\">\n        <div\n          class=\"h-3 bg-[repeating-linear-gradient(45deg,var(--tw-gradient-from)_0,var(--tw-gradient-from)_10px,var(--tw-gradient-to)_10px,var(--tw-gradient-to)_20px)] from-yellow-400 to-yellow-500\"\n          style=\"width: 25%\"\n        ></div>\n      </div>\n    </div>\n</div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "neobrutalism",
      "progress-bars"
    ],
    "source": "markmead/hyperui"
  },
  {
    "id": "hui-hyperui-marketing-newsletter-signup-3",
    "friendlyId": "hyperui-marketing-newsletter-signup-3",
    "title": "Split with latest issue (HyperUI)",
    "author": "hyperui",
    "category": "Forms",
    "likes": 0,
    "views": 0,
    "liked": false,
    "createdAt": "2026-12-14T07:24:25.867Z",
    "html": "<div class=\"mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8\">\n      <div class=\"grid gap-12 lg:grid-cols-2 lg:items-center\">\n        <div>\n          <p class=\"text-sm font-medium text-indigo-700\">The Friday Brief</p>\n\n          <h2 class=\"mt-2 text-2xl font-semibold text-balance text-gray-900 sm:text-3xl\">\n            Read it once, and you will know what to expect\n          </h2>\n\n          <p class=\"mt-4 max-w-lg text-pretty text-gray-700\">\n            Every issue has five links and one paragraph from the editor. It takes about six minutes\n            to read, and nothing in it is sponsored.\n          </p>\n\n          <form action=\"#\" class=\"mt-8 max-w-md\">\n            <label for=\"Email\" class=\"block text-sm font-medium text-gray-900\">\n              Email address\n            </label>\n\n            <input\n              type=\"email\"\n              id=\"Email\"\n              name=\"email\"\n              autocomplete=\"email\"\n              required\n              placeholder=\"you@company.com\"\n              class=\"mt-2 h-12 w-full rounded-md border-gray-300 shadow-sm\"\n            />\n\n            <button\n              type=\"submit\"\n              class=\"mt-3 h-12 w-full rounded-md bg-indigo-600 px-6 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600\"\n            >\n              Send me the next issue\n            </button>\n          </form>\n        </div>\n\n        <div class=\"rounded-xl border border-gray-200 bg-gray-50 p-6\">\n          <div class=\"flex items-baseline justify-between gap-4\">\n            <h3 class=\"font-semibold text-gray-900\">Latest issue</h3>\n\n            <p class=\"text-sm text-gray-700\">No. 84 · 21 November</p>\n          </div>\n\n          <ul class=\"mt-4 divide-y divide-gray-200\">\n            <li class=\"py-3\">\n              <p class=\"font-medium text-gray-900\">Why our checkout form lost 9% of buyers</p>\n\n              <p class=\"mt-0.5 text-sm text-gray-700\">Case study · 6 min read</p>\n            </li>\n\n            <li class=\"py-3\">\n              <p class=\"font-medium text-gray-900\">A calmer way to handle empty states</p>\n\n              <p class=\"mt-0.5 text-sm text-gray-700\">Design · 4 min read</p>\n            </li>\n\n            <li class=\"py-3\">\n              <p class=\"font-medium text-gray-900\">Container queries, one year in</p>\n\n              <p class=\"mt-0.5 text-sm text-gray-700\">Code · 8 min read</p>\n            </li>\n          </ul>\n        </div>\n      </div>\n    </div>",
    "css": "",
    "tags": [
      "tailwind",
      "hyperui",
      "marketing",
      "newsletter-signup"
    ],
    "source": "markmead/hyperui"
  }
];
