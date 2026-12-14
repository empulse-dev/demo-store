define(['jquery', 'domReady!'], function ($) {
    'use strict';

    var NEUTRAL = ['black', 'white', 'gray', 'grey'];

    function soften(hex) {
        var n = parseInt(hex.slice(1), 16);
        var mix = function (c) {
            return Math.round(c * 0.18 + 255 * 0.82);
        };

        return 'rgb(' + mix((n >> 16) & 255) + ',' + mix((n >> 8) & 255) + ',' + mix(n & 255) + ')';
    }

    function apply(info, option) {
        var label = option ? String(option.attr('data-option-label') || '') : '';
        var hex = option ? String(option.attr('data-option-tooltip-value') || '') : '';
        var neutral = !option || NEUTRAL.indexOf(label.toLowerCase()) !== -1 || !/^#[0-9a-f]{6}$/i.test(hex);
        var chip = info.children('.cf-tint-label');

        if (!chip.length) {
            chip = $('<span class="cf-tint-label"></span>').prependTo(info);
        }

        info.css('background-color', neutral ? '' : soften(hex));
        chip.text(label).toggle(label !== '');
    }

    function photoOption(info) {
        var src = String(info.find('.product-image-photo').attr('src') || '').toLowerCase();
        var match = info.find('.swatch-attribute.color .swatch-option.color').filter(function () {
            return src.indexOf('-' + String($(this).attr('data-option-label')).toLowerCase() + '_') !== -1;
        }).first();

        return match.length ? match : null;
    }

    function init(info) {
        if (info.data('cfTint') || !info.find('.swatch-attribute.color .swatch-option.color').length) {
            return;
        }

        info.data('cfTint', true);
        apply(info, photoOption(info));
    }

    var grid = document.querySelector('.catalog-category-view .products-grid');

    if (!grid) {
        return;
    }

    function scan() {
        $(grid).find('.product-item-info').each(function () {
            init($(this));
        });
    }

    new MutationObserver(scan).observe(grid, {childList: true, subtree: true});
    scan();

    $(grid).on('click', '.swatch-attribute.color .swatch-option.color', function () {
        var option = $(this);
        var info = option.closest('.product-item-info');

        setTimeout(function () {
            apply(info, option.hasClass('selected') ? option : photoOption(info));
        }, 0);
    });
});
