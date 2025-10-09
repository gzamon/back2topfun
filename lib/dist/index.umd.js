(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('react/jsx-runtime'), require('react'), require('framer-motion')) :
    typeof define === 'function' && define.amd ? define(['exports', 'react/jsx-runtime', 'react', 'framer-motion'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.Back2Top = {}, global.jsxRuntime, global.React, global.FramerMotion));
})(this, (function (exports, jsxRuntime, react, framerMotion) { 'use strict';

    /******************************************************************************
    Copyright (c) Microsoft Corporation.

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
    REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
    AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
    INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
    LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
    OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
    PERFORMANCE OF THIS SOFTWARE.
    ***************************************************************************** */
    /* global Reflect, Promise, SuppressedError, Symbol, Iterator */


    var __assign = function() {
        __assign = Object.assign || function __assign(t) {
            for (var s, i = 1, n = arguments.length; i < n; i++) {
                s = arguments[i];
                for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
            }
            return t;
        };
        return __assign.apply(this, arguments);
    };

    typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
    };

    /**
     * @license lucide-react v0.544.0 - ISC
     *
     * This source code is licensed under the ISC license.
     * See the LICENSE file in the root directory of this source tree.
     */

    const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    const toCamelCase = (string) => string.replace(
      /^([A-Z])|[\s-_]+(\w)/g,
      (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
    );
    const toPascalCase = (string) => {
      const camelCase = toCamelCase(string);
      return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    };
    const mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
    const hasA11yProp = (props) => {
      for (const prop in props) {
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
          return true;
        }
      }
    };

    /**
     * @license lucide-react v0.544.0 - ISC
     *
     * This source code is licensed under the ISC license.
     * See the LICENSE file in the root directory of this source tree.
     */

    var defaultAttributes = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    };

    /**
     * @license lucide-react v0.544.0 - ISC
     *
     * This source code is licensed under the ISC license.
     * See the LICENSE file in the root directory of this source tree.
     */


    const Icon = react.forwardRef(
      ({
        color = "currentColor",
        size = 24,
        strokeWidth = 2,
        absoluteStrokeWidth,
        className = "",
        children,
        iconNode,
        ...rest
      }, ref) => react.createElement(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className),
          ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => react.createElement(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      )
    );

    /**
     * @license lucide-react v0.544.0 - ISC
     *
     * This source code is licensed under the ISC license.
     * See the LICENSE file in the root directory of this source tree.
     */


    const createLucideIcon = (iconName, iconNode) => {
      const Component = react.forwardRef(
        ({ className, ...props }, ref) => react.createElement(Icon, {
          ref,
          iconNode,
          className: mergeClasses(
            `lucide-${toKebabCase(toPascalCase(iconName))}`,
            `lucide-${iconName}`,
            className
          ),
          ...props
        })
      );
      Component.displayName = toPascalCase(iconName);
      return Component;
    };

    /**
     * @license lucide-react v0.544.0 - ISC
     *
     * This source code is licensed under the ISC license.
     * See the LICENSE file in the root directory of this source tree.
     */


    const __iconNode = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
    const ChevronUp = createLucideIcon("chevron-up", __iconNode);

    var defaultConfig = {
        // 动画配置
        animationType: 'smooth',
        animationSpeed: 500,
        // 按钮样式
        buttonStyle: 'gradient',
        buttonShape: 'circle',
        buttonSize: 56,
        // 位置配置
        position: 'bottom-right',
        showAfterScroll: 100,
        // 颜色配置
        colors: {
            background: '#a855f7', // purple-500
            icon: '#ffffff',
            hover: '#9333ea', // purple-600
        },
        // 功能配置
        showScrollProgress: true,
        enableKeyboardShortcut: true,
        smoothScrollDuration: 800,
        // 特效配置
        enableParticles: false,
        enableSoundEffects: false,
        enableHapticFeedback: false,
    };

    var Back2Top = function (_a) {
        var _b = _a.config, userConfig = _b === void 0 ? {} : _b, _c = _a.className, className = _c === void 0 ? '' : _c, _d = _a.style, style = _d === void 0 ? {} : _d, onClick = _a.onClick, onShow = _a.onShow, onHide = _a.onHide;
        var config = __assign(__assign({}, defaultConfig), userConfig);
        var _e = react.useState(false), isVisible = _e[0], setIsVisible = _e[1];
        var _f = react.useState(0), scrollY = _f[0], setScrollY = _f[1];
        // 滚动监听
        react.useEffect(function () {
            var handleScroll = function () {
                var currentScrollY = window.scrollY;
                setScrollY(currentScrollY);
                var shouldShow = currentScrollY > config.showAfterScroll;
                if (shouldShow !== isVisible) {
                    setIsVisible(shouldShow);
                    if (shouldShow && onShow) {
                        onShow();
                    }
                    else if (!shouldShow && onHide) {
                        onHide();
                    }
                }
            };
            window.addEventListener('scroll', handleScroll, { passive: true });
            return function () { return window.removeEventListener('scroll', handleScroll); };
        }, [config.showAfterScroll, isVisible, onShow, onHide]);
        // 键盘快捷键
        react.useEffect(function () {
            if (!config.enableKeyboardShortcut)
                return;
            var handleKeyPress = function (e) {
                if (e.key === 'Home' || (e.ctrlKey && e.key === 'ArrowUp')) {
                    e.preventDefault();
                    scrollToTop();
                }
            };
            window.addEventListener('keydown', handleKeyPress);
            return function () { return window.removeEventListener('keydown', handleKeyPress); };
        }, [config.enableKeyboardShortcut]);
        // 滚动进度计算
        var scrollProgress = react.useMemo(function () {
            if (typeof window !== 'undefined') {
                var maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
                return Math.min(scrollY / maxScroll, 1);
            }
            return 0;
        }, [scrollY]);
        // 滚动到顶部
        var scrollToTop = react.useCallback(function () {
            if (onClick) {
                onClick();
            }
            var startY = window.scrollY;
            var startTime = performance.now();
            var animateScroll = function (currentTime) {
                var elapsed = currentTime - startTime;
                var progress = Math.min(elapsed / config.smoothScrollDuration, 1);
                // 缓动函数
                var easeOutCubic = function (t) { return 1 - Math.pow(1 - t, 3); };
                var easedProgress = easeOutCubic(progress);
                window.scrollTo(0, startY * (1 - easedProgress));
                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }
            };
            requestAnimationFrame(animateScroll);
        }, [config.smoothScrollDuration, onClick]);
        // 获取位置样式
        var getPositionStyles = function () {
            var baseStyles = {
                position: 'fixed',
                zIndex: 1000,
            };
            switch (config.position) {
                case 'bottom-right':
                    return __assign(__assign({}, baseStyles), { bottom: '2rem', right: '2rem' });
                case 'bottom-left':
                    return __assign(__assign({}, baseStyles), { bottom: '2rem', left: '2rem' });
                case 'top-right':
                    return __assign(__assign({}, baseStyles), { top: '2rem', right: '2rem' });
                case 'top-left':
                    return __assign(__assign({}, baseStyles), { top: '2rem', left: '2rem' });
                case 'bottom-center':
                    return __assign(__assign({}, baseStyles), { bottom: '2rem', left: '50%', transform: 'translateX(-50%)' });
                case 'top-center':
                    return __assign(__assign({}, baseStyles), { top: '2rem', left: '50%', transform: 'translateX(-50%)' });
                default:
                    return __assign(__assign({}, baseStyles), { bottom: '2rem', right: '2rem' });
            }
        };
        // 获取按钮样式
        var getButtonStyles = function () {
            var baseStyles = {
                width: "".concat(config.buttonSize, "px"),
                height: "".concat(config.buttonSize, "px"),
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
            };
            // 形状样式
            var shapeStyles = {
                circle: { borderRadius: '50%' },
                square: { borderRadius: '0' },
                rounded: { borderRadius: '8px' },
                capsule: { borderRadius: "".concat(config.buttonSize / 2, "px") },
            };
            // 按钮样式
            var buttonStyleMap = {
                solid: {
                    backgroundColor: config.colors.background,
                    color: config.colors.icon,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                },
                outline: {
                    backgroundColor: 'transparent',
                    color: config.colors.background,
                    border: "2px solid ".concat(config.colors.background),
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                },
                gradient: {
                    background: "linear-gradient(135deg, ".concat(config.colors.background, ", ").concat(config.colors.hover, ")"),
                    color: config.colors.icon,
                    boxShadow: "0 4px 15px ".concat(config.colors.background, "40"),
                },
                neon: {
                    backgroundColor: 'transparent',
                    color: config.colors.background,
                    border: "2px solid ".concat(config.colors.background),
                    boxShadow: "0 0 20px ".concat(config.colors.background, "60, inset 0 0 20px ").concat(config.colors.background, "20"),
                },
                glassmorphism: {
                    backgroundColor: "".concat(config.colors.background, "20"),
                    color: config.colors.icon,
                    backdropFilter: 'blur(10px)',
                    border: "1px solid ".concat(config.colors.background, "30"),
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                },
            };
            return __assign(__assign(__assign({}, baseStyles), shapeStyles[config.buttonShape]), buttonStyleMap[config.buttonStyle]);
        };
        // 动画配置
        var getAnimationProps = function () {
            var baseAnimation = {
                initial: { opacity: 0, scale: 0.8 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.8 },
                transition: { duration: config.animationSpeed / 1000 },
            };
            var animationMap = {
                smooth: baseAnimation,
                bounce: __assign(__assign({}, baseAnimation), { animate: { opacity: 1, scale: 1 }, transition: { type: 'spring', stiffness: 400, damping: 10 } }),
                elastic: __assign(__assign({}, baseAnimation), { transition: { type: 'spring', stiffness: 300, damping: 8 } }),
                spring: __assign(__assign({}, baseAnimation), { transition: { type: 'spring', stiffness: 200, damping: 12 } }),
                fade: {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: config.animationSpeed / 1000 },
                },
            };
            return animationMap[config.animationType] || baseAnimation;
        };
        return (jsxRuntime.jsx(framerMotion.AnimatePresence, { children: isVisible && (jsxRuntime.jsxs(framerMotion.motion.button, __assign({}, getAnimationProps(), { onClick: scrollToTop, style: __assign(__assign(__assign({}, getPositionStyles()), getButtonStyles()), style), className: className, whileHover: { scale: 1.1 }, whileTap: { scale: 0.95 }, "aria-label": "Scroll to top", children: [config.showScrollProgress && (jsxRuntime.jsx(framerMotion.motion.div, { style: {
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            borderRadius: 'inherit',
                            background: "conic-gradient(".concat(config.colors.hover, " ").concat(scrollProgress * 360, "deg, transparent 0deg)"),
                            padding: '2px',
                        }, children: jsxRuntime.jsx("div", { style: {
                                width: '100%',
                                height: '100%',
                                borderRadius: 'inherit',
                                backgroundColor: 'white',
                            } }) })), jsxRuntime.jsx(ChevronUp, { size: config.buttonSize * 0.4 })] }))) }));
    };

    exports.Back2Top = Back2Top;
    exports.defaultConfig = defaultConfig;

}));
//# sourceMappingURL=index.umd.js.map
