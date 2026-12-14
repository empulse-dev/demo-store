define(['jquery', 'domReady!'], function ($) {
    'use strict';

    var body = $('body');

    if (!body.hasClass('catalog-category-view')) {
        return;
    }

    var count = $('.column.main > .toolbar-products').first().find('.toolbar-amount .toolbar-number').first().text();
    var title = $('.page-title-wrapper .page-title');

    if (count && !title.find('.cf-count').length) {
        title.append($('<sup class="cf-count"></sup>').text(count));
    }

    var sidebar = $('.sidebar.sidebar-main');
    var toolbars = $('.column.main > .toolbar-products');
    var toolbar = toolbars.first().addClass('cf-toolbar');

    toolbars.last().not(toolbar).addClass('cf-toolbar-bottom');

    if (!sidebar.length || !toolbar.length) {
        return;
    }

    function toggle(open) {
        body.toggleClass('cf-filters-open', open);
    }

    var button = $('<button type="button" class="cf-filters-btn" aria-controls="layered-filter-block"></button>')
        .append('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>')
        .append($('<span></span>').text('Filters'))
        .on('click', function () {
            toggle(true);
        });

    toolbar.append(button);

    var head = $('<div class="cf-drawer-head"></div>')
        .append($('<strong></strong>').text('Filters'))
        .append($('<button type="button" aria-label="Close filters">&times;</button>').on('click', function () {
            toggle(false);
        }));

    sidebar.addClass('cf-drawer').prepend(head).appendTo(body);
    body.append($('<div class="cf-scrim"></div>').on('click', function () {
        toggle(false);
    }));

    $(document).on('keydown', function (event) {
        if (event.key === 'Escape') {
            toggle(false);
        }
    });
});
