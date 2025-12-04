/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ./images/roast-fire.avif */ \"./src/images/roast-fire.avif\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\r\n    --white: #fff;\r\n    --gray: #8d8d8d4b;\r\n    --black: #161616;\r\n}\r\n\r\n* {\r\n    padding: 0px;\r\n    margin: 0px;\r\n    box-sizing: border-box;\r\n    font-family: Arial, Helvetica, sans-serif\r\n}\r\n\r\nbody {\r\n    position: relative;\r\n    height: 100vh;\r\n}\r\n\r\nbody::before {\r\n    content: \"\";\r\n    position: fixed;\r\n    top: -15px;\r\n    left: -15px;\r\n    right: -15px;\r\n    bottom: -15px;\r\n    background-image: url(${___CSS_LOADER_URL_REPLACEMENT_0___});\r\n    background-size: cover;\r\n    background-position: center;\r\n    filter: blur(10px);\r\n    z-index: -1;\r\n}\r\n\r\nbody::selection {\r\n    background-color: rgb(161, 137, 0);\r\n    color: black;\r\n}\r\n\r\nheader {\r\n    background-color: var(--gray);\r\n}\r\n\r\nnav {\r\n    display: flex;\r\n    justify-content: center;\r\n    height: clamp(20px, 15vh, 100px);\r\n    margin-bottom: 40px;\r\n}\r\n\r\nbutton {\r\n    background-color: black;\r\n    color: var(--white);\r\n    border: 1px solid var(--gray);\r\n    font-size: min(1rem, 2vw);\r\n    flex: 0 1 200px;\r\n    transition: 0.15s;\r\n}\r\n\r\nbutton:hover {\r\n    background-color: #464646;\r\n    color: darkorange;\r\n    transform: translateY(-5px)\r\n}\r\n\r\n#content {\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: clamp(100px, 85vw, 900px);\r\n    margin: auto;\r\n    align-items: center;\r\n    text-align: center;\r\n    gap: 20px;\r\n    padding: 20px 15px 20px 15px;\r\n    background-color: var(--gray);\r\n    border-radius: 12px;\r\n    border: 1.5px solid black;\r\n}\r\n\r\n/* -----------------HOME----------------- */\r\n\r\nimg {\r\n    width: 400px;\r\n    aspect-ratio: 1 / 1;\r\n    border-radius: 50%;\r\n}\r\n\r\n.text-head {\r\n    font-size: 3rem;\r\n    color: white;\r\n}\r\n\r\n.text-intro {\r\n    background-color: black;\r\n    color: white;\r\n    box-shadow: 0px 0px 14px 12px rgba(0, 0, 0);\r\n    padding: 5px 15px;\r\n}\r\n\r\nspan {\r\n    color: darkorange;\r\n}\r\n\r\nh2 {\r\n    color: white;\r\n}\r\n\r\n/*-----------MENU----------------*/\r\n\r\n\r\n.menu-grid {\r\n    display: grid;\r\n    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\r\n    gap: 20px;\r\n    color: var(--white);\r\n    width: 100%;\r\n    justify-content: center;\r\n    /* padding: 0px 100px 0px 100px; */\r\n}\r\n\r\n.food-card {\r\n    background-color: var(--black);\r\n    border-radius: 5px;\r\n    padding: 20px 20px;\r\n}\r\n\r\n.food-card p {\r\n    font-weight: 600;\r\n}\r\n\r\n.food-card img {\r\n    aspect-ratio: 1 / 1;\r\n    border-radius: 50%;\r\n    width: clamp(100px, 10vw, 175px);\r\n    transition: filter 0.3s ease, opacity 0.3s ease;\r\n}\r\n\r\n.food-card div {\r\n    position: relative;\r\n}\r\n\r\n.food-card div p {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: 50%;\r\n    transform: translate(-50%, 80px);\r\n    opacity: 0;\r\n    transition: transform 0.3s ease, opacity 0.3s ease;\r\n    pointer-events: none;\r\n}\r\n\r\n.food-card img:hover+p {\r\n    transform: translate(-50%, -50%);\r\n    opacity: 1;\r\n}\r\n\r\n.food-card img:hover {\r\n    filter: brightness(20%)\r\n}\r\n\r\n\r\n/*  --------------ABOUT----------- */\r\n\r\n.about-text {\r\n    color: var(--white);\r\n    font-weight: 500;\r\n    padding: 40px;\r\n}\r\n\r\n.about-details {\r\n    width: 100%;\r\n    color: var(--white);\r\n    font-weight: 500;\r\n    text-align: left;\r\n    padding-left: 50px;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js":
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/about-tab.js":
/*!**************************!*\
  !*** ./src/about-tab.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAboutContent: () => (/* binding */ loadAboutContent)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n\r\n\r\nfunction loadAboutContent() {\r\n    const content = document.querySelector(\"#content\");\r\n\r\n    const about_head = document.createElement(\"h1\");\r\n    about_head.classList.add(\"text-head\");\r\n    about_head.textContent = \"About Us\";\r\n\r\n    const about_text = document.createElement(\"h3\");\r\n    about_text.textContent = \"Roast Basket is a homegrown restaurant specializing in flavorful lechon and roast dishes made with fresh ingredients and traditional slow-roasting techniques. We bring hearty, satisfying meals that capture the rich taste of Filipino comfort food in every bite.\";\r\n    about_text.classList.add(\"about-text\");\r\n\r\n    const about_reserve = document.createElement(\"h3\");\r\n    about_reserve.classList.add(\"about-details\");\r\n    about_reserve.textContent = \"Make your reservations now.\"\r\n\r\n    const location = document.createElement(\"h3\");\r\n    location.classList.add(\"about-details\");\r\n    location.textContent = \"🗺️ 123 Maginoo Street, Brgy. Poblacion, Ciudad City, 1234 Malagog Del Sur\";\r\n\r\n    const contact = document.createElement(\"h3\");\r\n    contact.classList.add(\"about-details\");\r\n    contact.textContent = \"☎️ 09112233445\"\r\n\r\n    content.appendChild(about_head);\r\n    content.appendChild(about_text);\r\n    content.appendChild(about_reserve);\r\n    content.appendChild(location);\r\n    content.appendChild(contact);\r\n\r\n}\r\n\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/about-tab.js?\n}");

/***/ }),

/***/ "./src/home-tab.js":
/*!*************************!*\
  !*** ./src/home-tab.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHomeContent: () => (/* binding */ loadHomeContent)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _images_roast_pig_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/roast-pig.jpg */ \"./src/images/roast-pig.jpg\");\n\r\n\r\n\r\nfunction loadHomeContent() {\r\n    //ELEMENTS\r\n    const content = document.querySelector(\"#content\");\r\n    const home_head = document.createElement(\"h1\");\r\n    home_head.textContent = \"Mabuhay!\"\r\n    home_head.classList.add(\"text-head\");\r\n\r\n    const home_intro = document.createElement(\"h1\");\r\n    home_intro.textContent = \"Welcome to \";\r\n    home_intro.classList.add(\"text-intro\");\r\n\r\n    const span = document.createElement(\"span\");\r\n    span.textContent = \"Roast Basket\";\r\n\r\n    const home_text = document.createElement(\"h2\");\r\n    home_text.textContent = \"Here we serve the finest savory roast meats of the Philippines\"\r\n\r\n    const home_img = document.createElement(\"img\");\r\n    home_img.src = _images_roast_pig_jpg__WEBPACK_IMPORTED_MODULE_1__;\r\n    home_img.alt = \"liempo\";\r\n\r\n    const home_bottom = document.createElement(\"h2\");\r\n    home_bottom.textContent = \"Come and eat with us!\"\r\n\r\n    content.appendChild(home_head);\r\n    content.appendChild(home_intro);\r\n    home_intro.appendChild(span);\r\n    content.appendChild(home_text);\r\n    content.appendChild(home_img);\r\n    content.appendChild(home_bottom);\r\n\r\n\r\n\r\n    //CLICK EVENT CHANGE TAB\r\n\r\n};\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/home-tab.js?\n}");

/***/ }),

/***/ "./src/images/image-export.js":
/*!************************************!*\
  !*** ./src/images/image-export.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   inihaw_pusit: () => (/* reexport default export from named module */ _inihaw_pusit_jpg__WEBPACK_IMPORTED_MODULE_5__),\n/* harmony export */   lechon_baka: () => (/* reexport default export from named module */ _lechon_baka_jpg__WEBPACK_IMPORTED_MODULE_2__),\n/* harmony export */   lechon_belly: () => (/* reexport default export from named module */ _lechon_belly_jpg__WEBPACK_IMPORTED_MODULE_0__),\n/* harmony export */   lechon_kawali: () => (/* reexport default export from named module */ _lechon_kawali_jpg__WEBPACK_IMPORTED_MODULE_3__),\n/* harmony export */   lechon_manok: () => (/* reexport default export from named module */ _lechon_manok_jpg__WEBPACK_IMPORTED_MODULE_1__),\n/* harmony export */   lechon_pato: () => (/* reexport default export from named module */ _lechon_pato_jpg__WEBPACK_IMPORTED_MODULE_4__)\n/* harmony export */ });\n/* harmony import */ var _lechon_belly_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./lechon_belly.jpg */ \"./src/images/lechon_belly.jpg\");\n/* harmony import */ var _lechon_manok_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lechon_manok.jpg */ \"./src/images/lechon_manok.jpg\");\n/* harmony import */ var _lechon_baka_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./lechon_baka.jpg */ \"./src/images/lechon_baka.jpg\");\n/* harmony import */ var _lechon_kawali_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./lechon_kawali.jpg */ \"./src/images/lechon_kawali.jpg\");\n/* harmony import */ var _lechon_pato_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./lechon_pato.jpg */ \"./src/images/lechon_pato.jpg\");\n/* harmony import */ var _inihaw_pusit_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./inihaw_pusit.jpg */ \"./src/images/inihaw_pusit.jpg\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/images/image-export.js?\n}");

/***/ }),

/***/ "./src/images/inihaw_pusit.jpg":
/*!*************************************!*\
  !*** ./src/images/inihaw_pusit.jpg ***!
  \*************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"f667a28a58d39959b28c.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/inihaw_pusit.jpg?\n}");

/***/ }),

/***/ "./src/images/lechon_baka.jpg":
/*!************************************!*\
  !*** ./src/images/lechon_baka.jpg ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"2942312329ffb9987cc2.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/lechon_baka.jpg?\n}");

/***/ }),

/***/ "./src/images/lechon_belly.jpg":
/*!*************************************!*\
  !*** ./src/images/lechon_belly.jpg ***!
  \*************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"2769be46ad1375be4671.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/lechon_belly.jpg?\n}");

/***/ }),

/***/ "./src/images/lechon_kawali.jpg":
/*!**************************************!*\
  !*** ./src/images/lechon_kawali.jpg ***!
  \**************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"5c1f9415af781bbe0ba5.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/lechon_kawali.jpg?\n}");

/***/ }),

/***/ "./src/images/lechon_manok.jpg":
/*!*************************************!*\
  !*** ./src/images/lechon_manok.jpg ***!
  \*************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"24bd201ad5521f9fbb59.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/lechon_manok.jpg?\n}");

/***/ }),

/***/ "./src/images/lechon_pato.jpg":
/*!************************************!*\
  !*** ./src/images/lechon_pato.jpg ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"273847387646babfde66.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/lechon_pato.jpg?\n}");

/***/ }),

/***/ "./src/images/roast-fire.avif":
/*!************************************!*\
  !*** ./src/images/roast-fire.avif ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"47d14db74b1d253c1b16.avif\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/roast-fire.avif?\n}");

/***/ }),

/***/ "./src/images/roast-pig.jpg":
/*!**********************************!*\
  !*** ./src/images/roast-pig.jpg ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"fba251b4f8eaa258828f.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/roast-pig.jpg?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _home_tab_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home-tab.js */ \"./src/home-tab.js\");\n/* harmony import */ var _menu_tab_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu-tab.js */ \"./src/menu-tab.js\");\n/* harmony import */ var _about_tab_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./about-tab.js */ \"./src/about-tab.js\");\n\r\n\r\n\r\n\r\n\r\n(0,_home_tab_js__WEBPACK_IMPORTED_MODULE_1__.loadHomeContent)();\r\n\r\nconst content = document.querySelector(\"#content\");\r\n\r\nconst home_button = document.querySelector(\".home\").addEventListener(\"click\", () => {\r\n    content.innerHTML = \"\";\r\n    (0,_home_tab_js__WEBPACK_IMPORTED_MODULE_1__.loadHomeContent)();\r\n});\r\n\r\nconst menu_button = document.querySelector(\".menu\").addEventListener(\"click\", () => {\r\n    content.innerHTML = \"\";\r\n    (0,_menu_tab_js__WEBPACK_IMPORTED_MODULE_2__.loadMenuContent)();\r\n});\r\n\r\nconst about_button = document.querySelector(\".about\").addEventListener(\"click\", () => {\r\n    content.innerHTML = \"\";\r\n    (0,_about_tab_js__WEBPACK_IMPORTED_MODULE_3__.loadAboutContent)();\r\n});\r\n\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/menu-tab.js":
/*!*************************!*\
  !*** ./src/menu-tab.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenuContent: () => (/* binding */ loadMenuContent)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/image-export.js */ \"./src/images/image-export.js\");\n\r\n\r\n\r\nfunction loadMenuContent() {\r\n    const menu_items = {\r\n        lechon_belly: [`Lechon Belly`, `Crispy roasted pork belly.`, _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__.lechon_belly],\r\n        lechon_manok: [`Lechon Manok`, `Spit-roasted marinated chicken.`, _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__.lechon_manok],\r\n        lechon_baka: [`Lechon Baka`, `Slow-roasted, smoky beef.`, _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__.lechon_baka],\r\n        lechon_kawali: [`Lechon Kawali`, `Deep-fried crispy pork belly.`, _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__.lechon_kawali],\r\n        lechon_pato: [`Lechon Pato`, `Roasted seasoned duck.`, _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__.lechon_pato],\r\n        inihaw_pusit: [`Inihaw na Pusit`, `Grilled marinated squid.`, _images_image_export_js__WEBPACK_IMPORTED_MODULE_1__.inihaw_pusit]\r\n    }\r\n\r\n    const content = document.querySelector(\"#content\");\r\n\r\n    const menu_head = document.createElement(\"h1\");\r\n    menu_head.classList.add(\"text-head\");\r\n    menu_head.textContent = \"Our Menu\";\r\n\r\n    const menu_item_container = document.createElement(\"div\");\r\n    menu_item_container.classList.add(\"menu-grid\");\r\n\r\n    for (let item in menu_items) {\r\n        const food_card = document.createElement(\"div\");\r\n        food_card.classList.add(\"food-card\");\r\n\r\n        const food_img_wrapper = document.createElement(\"div\");\r\n\r\n        const food_title = document.createElement(\"p\");\r\n        food_title.textContent = menu_items[item][0];\r\n\r\n        const food_img = document.createElement(\"img\");\r\n        food_img.src = menu_items[item][2];\r\n\r\n        const food_desc = document.createElement(\"p\");\r\n        food_desc.textContent = menu_items[item][1];\r\n\r\n        food_card.appendChild(food_img_wrapper);\r\n        food_img_wrapper.appendChild(food_img);\r\n        food_img_wrapper.appendChild(food_desc);\r\n        food_card.appendChild(food_title);\r\n\r\n\r\n        menu_item_container.appendChild(food_card);\r\n    }\r\n\r\n    content.appendChild(menu_head);\r\n    content.appendChild(menu_item_container);\r\n}\r\n\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/menu-tab.js?\n}");

/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;