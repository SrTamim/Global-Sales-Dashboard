/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./frontend/context/FiltersContext.tsx":
/*!*********************************************!*\
  !*** ./frontend/context/FiltersContext.tsx ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   FiltersProvider: () => (/* binding */ FiltersProvider),\n/* harmony export */   useFilters: () => (/* binding */ useFilters)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst DEFAULT_FILTERS = {\n    startDate: \"2019-01-01\",\n    endDate: \"2022-12-31\",\n    regions: [],\n    categories: [],\n    segments: [],\n    countries: [],\n    search: \"\",\n    topN: 10,\n    topNType: \"products\"\n};\nconst Ctx = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({\n    filters: DEFAULT_FILTERS,\n    setFilters: ()=>{},\n    resetFilters: ()=>{},\n    queryString: \"\"\n});\nfunction FiltersProvider({ children }) {\n    const [filters, setAll] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(DEFAULT_FILTERS);\n    const setFilters = (patch)=>setAll((prev)=>({\n                ...prev,\n                ...patch\n            }));\n    const resetFilters = ()=>setAll(DEFAULT_FILTERS);\n    const queryString = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(()=>{\n        const p = new URLSearchParams();\n        if (filters.startDate) p.set(\"startDate\", filters.startDate);\n        if (filters.endDate) p.set(\"endDate\", filters.endDate);\n        filters.regions.forEach((r)=>p.append(\"region\", r));\n        filters.categories.forEach((c)=>p.append(\"category\", c));\n        filters.segments.forEach((s)=>p.append(\"segment\", s));\n        filters.countries.forEach((c)=>p.append(\"country\", c));\n        if (filters.search) p.set(\"search\", filters.search);\n        return p.toString();\n    }, [\n        filters\n    ]);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Ctx.Provider, {\n        value: {\n            filters,\n            setFilters,\n            resetFilters,\n            queryString\n        },\n        children: children\n    }, void 0, false, {\n        fileName: \"L:\\\\Projects\\\\Global Sales Dashboard\\\\frontend\\\\context\\\\FiltersContext.tsx\",\n        lineNumber: 51,\n        columnNumber: 5\n    }, this);\n}\nconst useFilters = ()=>(0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(Ctx);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9mcm9udGVuZC9jb250ZXh0L0ZpbHRlcnNDb250ZXh0LnRzeCIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQWdGO0FBR2hGLE1BQU1JLGtCQUEyQjtJQUMvQkMsV0FBWTtJQUNaQyxTQUFZO0lBQ1pDLFNBQVksRUFBRTtJQUNkQyxZQUFZLEVBQUU7SUFDZEMsVUFBWSxFQUFFO0lBQ2RDLFdBQVksRUFBRTtJQUNkQyxRQUFZO0lBQ1pDLE1BQVk7SUFDWkMsVUFBWTtBQUNkO0FBU0EsTUFBTUMsb0JBQU1kLG9EQUFhQSxDQUFxQjtJQUM1Q2UsU0FBY1g7SUFDZFksWUFBYyxLQUFPO0lBQ3JCQyxjQUFjLEtBQU87SUFDckJDLGFBQWM7QUFDaEI7QUFFTyxTQUFTQyxnQkFBZ0IsRUFBRUMsUUFBUSxFQUEyQjtJQUNuRSxNQUFNLENBQUNMLFNBQVNNLE9BQU8sR0FBR25CLCtDQUFRQSxDQUFVRTtJQUU1QyxNQUFNWSxhQUFhLENBQUNNLFFBQ2xCRCxPQUFPRSxDQUFBQSxPQUFTO2dCQUFFLEdBQUdBLElBQUk7Z0JBQUUsR0FBR0QsS0FBSztZQUFDO0lBRXRDLE1BQU1MLGVBQWUsSUFBTUksT0FBT2pCO0lBRWxDLE1BQU1jLGNBQWNmLDhDQUFPQSxDQUFDO1FBQzFCLE1BQU1xQixJQUFJLElBQUlDO1FBQ2QsSUFBSVYsUUFBUVYsU0FBUyxFQUFFbUIsRUFBRUUsR0FBRyxDQUFDLGFBQWFYLFFBQVFWLFNBQVM7UUFDM0QsSUFBSVUsUUFBUVQsT0FBTyxFQUFJa0IsRUFBRUUsR0FBRyxDQUFDLFdBQWFYLFFBQVFULE9BQU87UUFDekRTLFFBQVFSLE9BQU8sQ0FBQ29CLE9BQU8sQ0FBQ0MsQ0FBQUEsSUFBUUosRUFBRUssTUFBTSxDQUFDLFVBQVlEO1FBQ3JEYixRQUFRUCxVQUFVLENBQUNtQixPQUFPLENBQUNHLENBQUFBLElBQUtOLEVBQUVLLE1BQU0sQ0FBQyxZQUFZQztRQUNyRGYsUUFBUU4sUUFBUSxDQUFDa0IsT0FBTyxDQUFDSSxDQUFBQSxJQUFPUCxFQUFFSyxNQUFNLENBQUMsV0FBWUU7UUFDckRoQixRQUFRTCxTQUFTLENBQUNpQixPQUFPLENBQUNHLENBQUFBLElBQU1OLEVBQUVLLE1BQU0sQ0FBQyxXQUFZQztRQUNyRCxJQUFJZixRQUFRSixNQUFNLEVBQUVhLEVBQUVFLEdBQUcsQ0FBQyxVQUFVWCxRQUFRSixNQUFNO1FBQ2xELE9BQU9hLEVBQUVRLFFBQVE7SUFDbkIsR0FBRztRQUFDakI7S0FBUTtJQUVaLHFCQUNFLDhEQUFDRCxJQUFJbUIsUUFBUTtRQUFDQyxPQUFPO1lBQUVuQjtZQUFTQztZQUFZQztZQUFjQztRQUFZO2tCQUNuRUU7Ozs7OztBQUdQO0FBRU8sTUFBTWUsYUFBYSxJQUFNbEMsaURBQVVBLENBQUNhLEtBQUsiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9nbG9iYWwtc2FsZXMtZGFzaGJvYXJkLy4vZnJvbnRlbmQvY29udGV4dC9GaWx0ZXJzQ29udGV4dC50c3g/MWRmZiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjcmVhdGVDb250ZXh0LCB1c2VDb250ZXh0LCB1c2VTdGF0ZSwgdXNlTWVtbywgUmVhY3ROb2RlIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHR5cGUgeyBGaWx0ZXJzIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBERUZBVUxUX0ZJTFRFUlM6IEZpbHRlcnMgPSB7XG4gIHN0YXJ0RGF0ZTogICcyMDE5LTAxLTAxJyxcbiAgZW5kRGF0ZTogICAgJzIwMjItMTItMzEnLFxuICByZWdpb25zOiAgICBbXSxcbiAgY2F0ZWdvcmllczogW10sXG4gIHNlZ21lbnRzOiAgIFtdLFxuICBjb3VudHJpZXM6ICBbXSxcbiAgc2VhcmNoOiAgICAgJycsXG4gIHRvcE46ICAgICAgIDEwLFxuICB0b3BOVHlwZTogICAncHJvZHVjdHMnLFxufTtcblxuaW50ZXJmYWNlIEZpbHRlcnNDb250ZXh0VHlwZSB7XG4gIGZpbHRlcnM6IEZpbHRlcnM7XG4gIHNldEZpbHRlcnM6IChmOiBQYXJ0aWFsPEZpbHRlcnM+KSA9PiB2b2lkO1xuICByZXNldEZpbHRlcnM6ICgpID0+IHZvaWQ7XG4gIHF1ZXJ5U3RyaW5nOiBzdHJpbmc7XG59XG5cbmNvbnN0IEN0eCA9IGNyZWF0ZUNvbnRleHQ8RmlsdGVyc0NvbnRleHRUeXBlPih7XG4gIGZpbHRlcnM6ICAgICAgREVGQVVMVF9GSUxURVJTLFxuICBzZXRGaWx0ZXJzOiAgICgpID0+IHt9LFxuICByZXNldEZpbHRlcnM6ICgpID0+IHt9LFxuICBxdWVyeVN0cmluZzogICcnLFxufSk7XG5cbmV4cG9ydCBmdW5jdGlvbiBGaWx0ZXJzUHJvdmlkZXIoeyBjaGlsZHJlbiB9OiB7IGNoaWxkcmVuOiBSZWFjdE5vZGUgfSkge1xuICBjb25zdCBbZmlsdGVycywgc2V0QWxsXSA9IHVzZVN0YXRlPEZpbHRlcnM+KERFRkFVTFRfRklMVEVSUyk7XG5cbiAgY29uc3Qgc2V0RmlsdGVycyA9IChwYXRjaDogUGFydGlhbDxGaWx0ZXJzPikgPT5cbiAgICBzZXRBbGwocHJldiA9PiAoeyAuLi5wcmV2LCAuLi5wYXRjaCB9KSk7XG5cbiAgY29uc3QgcmVzZXRGaWx0ZXJzID0gKCkgPT4gc2V0QWxsKERFRkFVTFRfRklMVEVSUyk7XG5cbiAgY29uc3QgcXVlcnlTdHJpbmcgPSB1c2VNZW1vKCgpID0+IHtcbiAgICBjb25zdCBwID0gbmV3IFVSTFNlYXJjaFBhcmFtcygpO1xuICAgIGlmIChmaWx0ZXJzLnN0YXJ0RGF0ZSkgcC5zZXQoJ3N0YXJ0RGF0ZScsIGZpbHRlcnMuc3RhcnREYXRlKTtcbiAgICBpZiAoZmlsdGVycy5lbmREYXRlKSAgIHAuc2V0KCdlbmREYXRlJywgICBmaWx0ZXJzLmVuZERhdGUpO1xuICAgIGZpbHRlcnMucmVnaW9ucy5mb3JFYWNoKHIgICAgPT4gcC5hcHBlbmQoJ3JlZ2lvbicsICAgcikpO1xuICAgIGZpbHRlcnMuY2F0ZWdvcmllcy5mb3JFYWNoKGMgPT4gcC5hcHBlbmQoJ2NhdGVnb3J5JywgYykpO1xuICAgIGZpbHRlcnMuc2VnbWVudHMuZm9yRWFjaChzICAgPT4gcC5hcHBlbmQoJ3NlZ21lbnQnLCAgcykpO1xuICAgIGZpbHRlcnMuY291bnRyaWVzLmZvckVhY2goYyAgPT4gcC5hcHBlbmQoJ2NvdW50cnknLCAgYykpO1xuICAgIGlmIChmaWx0ZXJzLnNlYXJjaCkgcC5zZXQoJ3NlYXJjaCcsIGZpbHRlcnMuc2VhcmNoKTtcbiAgICByZXR1cm4gcC50b1N0cmluZygpO1xuICB9LCBbZmlsdGVyc10pO1xuXG4gIHJldHVybiAoXG4gICAgPEN0eC5Qcm92aWRlciB2YWx1ZT17eyBmaWx0ZXJzLCBzZXRGaWx0ZXJzLCByZXNldEZpbHRlcnMsIHF1ZXJ5U3RyaW5nIH19PlxuICAgICAge2NoaWxkcmVufVxuICAgIDwvQ3R4LlByb3ZpZGVyPlxuICApO1xufVxuXG5leHBvcnQgY29uc3QgdXNlRmlsdGVycyA9ICgpID0+IHVzZUNvbnRleHQoQ3R4KTtcbiJdLCJuYW1lcyI6WyJjcmVhdGVDb250ZXh0IiwidXNlQ29udGV4dCIsInVzZVN0YXRlIiwidXNlTWVtbyIsIkRFRkFVTFRfRklMVEVSUyIsInN0YXJ0RGF0ZSIsImVuZERhdGUiLCJyZWdpb25zIiwiY2F0ZWdvcmllcyIsInNlZ21lbnRzIiwiY291bnRyaWVzIiwic2VhcmNoIiwidG9wTiIsInRvcE5UeXBlIiwiQ3R4IiwiZmlsdGVycyIsInNldEZpbHRlcnMiLCJyZXNldEZpbHRlcnMiLCJxdWVyeVN0cmluZyIsIkZpbHRlcnNQcm92aWRlciIsImNoaWxkcmVuIiwic2V0QWxsIiwicGF0Y2giLCJwcmV2IiwicCIsIlVSTFNlYXJjaFBhcmFtcyIsInNldCIsImZvckVhY2giLCJyIiwiYXBwZW5kIiwiYyIsInMiLCJ0b1N0cmluZyIsIlByb3ZpZGVyIiwidmFsdWUiLCJ1c2VGaWx0ZXJzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./frontend/context/FiltersContext.tsx\n");

/***/ }),

/***/ "./pages/_app.tsx":
/*!************************!*\
  !*** ./pages/_app.tsx ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _frontend_context_FiltersContext__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../frontend/context/FiltersContext */ \"./frontend/context/FiltersContext.tsx\");\n/* harmony import */ var _frontend_styles_globals_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../frontend/styles/globals.css */ \"./frontend/styles/globals.css\");\n/* harmony import */ var _frontend_styles_globals_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_frontend_styles_globals_css__WEBPACK_IMPORTED_MODULE_2__);\n\n\n\nfunction App({ Component, pageProps }) {\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_frontend_context_FiltersContext__WEBPACK_IMPORTED_MODULE_1__.FiltersProvider, {\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n            ...pageProps\n        }, void 0, false, {\n            fileName: \"L:\\\\Projects\\\\Global Sales Dashboard\\\\pages\\\\_app.tsx\",\n            lineNumber: 8,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"L:\\\\Projects\\\\Global Sales Dashboard\\\\pages\\\\_app.tsx\",\n        lineNumber: 7,\n        columnNumber: 5\n    }, this);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLnRzeCIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQ3FFO0FBQzdCO0FBRXpCLFNBQVNDLElBQUksRUFBRUMsU0FBUyxFQUFFQyxTQUFTLEVBQVk7SUFDNUQscUJBQ0UsOERBQUNILDZFQUFlQTtrQkFDZCw0RUFBQ0U7WUFBVyxHQUFHQyxTQUFTOzs7Ozs7Ozs7OztBQUc5QiIsInNvdXJjZXMiOlsid2VicGFjazovL2dsb2JhbC1zYWxlcy1kYXNoYm9hcmQvLi9wYWdlcy9fYXBwLnRzeD8yZmJlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB0eXBlIHsgQXBwUHJvcHMgfSBmcm9tICduZXh0L2FwcCc7XG5pbXBvcnQgeyBGaWx0ZXJzUHJvdmlkZXIgfSBmcm9tICcuLi9mcm9udGVuZC9jb250ZXh0L0ZpbHRlcnNDb250ZXh0JztcbmltcG9ydCAnLi4vZnJvbnRlbmQvc3R5bGVzL2dsb2JhbHMuY3NzJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQXBwKHsgQ29tcG9uZW50LCBwYWdlUHJvcHMgfTogQXBwUHJvcHMpIHtcbiAgcmV0dXJuIChcbiAgICA8RmlsdGVyc1Byb3ZpZGVyPlxuICAgICAgPENvbXBvbmVudCB7Li4ucGFnZVByb3BzfSAvPlxuICAgIDwvRmlsdGVyc1Byb3ZpZGVyPlxuICApO1xufVxuIl0sIm5hbWVzIjpbIkZpbHRlcnNQcm92aWRlciIsIkFwcCIsIkNvbXBvbmVudCIsInBhZ2VQcm9wcyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./pages/_app.tsx\n");

/***/ }),

/***/ "./frontend/styles/globals.css":
/*!*************************************!*\
  !*** ./frontend/styles/globals.css ***!
  \*************************************/
/***/ (() => {



/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/_app.tsx"));
module.exports = __webpack_exports__;

})();