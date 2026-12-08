/**
 * CCPS (Central Content Publishing System) Integration
 * Standardized Government of India MeitY / MyGov / DBIM 3.0 Module
 */
(function () {
    'use strict';

    function initCcps() {
        fetch('/api/ccps/config')
            .then(function (res) {
                return res.ok ? res.json() : { enabled: true, topBannerMode: 'standalone' };
            })
            .catch(function () {
                return { enabled: true, topBannerMode: 'standalone' };
            })
            .then(function (config) {
                if (config && config.enabled === false) {
                    return;
                }
                return fetch('/api/ccps/content')
                    .then(function (res) {
                        if (!res.ok) throw new Error('HTTP ' + res.status);
                        return res.json();
                    })
                    .then(function (data) {
                        if (!data) return;
                        var placeholder = document.getElementById('ccpsTopBannerPlaceholder');
                        var attrMode = placeholder ? placeholder.getAttribute('data-ccps-banner-mode') : null;
                        var mode = (window.CCPS_TOP_BANNER_MODE || attrMode || (config && config.topBannerMode) || 'standalone').toLowerCase();
                        handleCcpsData(data, mode);
                    });
            })
            .catch(function (err) {
                console.warn('CCPS content unavailable:', err.message);
            });
    }

    function handleCcpsData(data, topBannerMode) {
        var items = Array.isArray(data.response) ? data.response : [];
        var overlayData = null;
        var centralPostData = null;
        var topBannerData = null;

        // Parse items from response array
        items.forEach(function (item) {
            if (item.popup_image || item.popup_banner) {
                overlayData = item;
            }
            if (item.ministry_layout_type) {
                centralPostData = item;
            }
            if (item.image_1 || item.image_2 || item.image_3 || item.image_4 || item.image_5) {
                topBannerData = item;
            }
        });

        // Also check top-level keys if API formatted differently
        if (!overlayData && (data.popup_image || data.popup_banner)) {
            overlayData = data;
        }
        if (!centralPostData && data.ministry_layout_type) {
            centralPostData = data;
        }
        if (!topBannerData && (data.image_1 || data.image_2 || data.image_3)) {
            topBannerData = data;
        }

        // 1. Overlay Banner (Popup)
        if (overlayData) {
            renderOverlayBanner(overlayData);
        }

        // 2. Top Banner ('standalone' or 'carousel' first slide)
        if (topBannerData) {
            renderTopBanner(topBannerData, topBannerMode);
        }

        // 3. Central Posts (960x245px dynamic grid)
        if (centralPostData) {
            renderCentralPosts(centralPostData);
        }
    }

    // =========================================================================
    // 1. OVERLAY BANNER
    // =========================================================================
    function renderOverlayBanner(item) {
        var popup = item.popup_image || (Array.isArray(item.popup_banner) && item.popup_banner.length > 0 ? item.popup_banner[0] : null);
        if (!popup || !popup.url) return;

        // Display once per session
        if (sessionStorage.getItem('ccps_overlay_dismissed') === 'true') {
            return;
        }

        var link = item.external_link || item.onclick_url || popup.link || '#';
        var altText = popup.alt || 'Government Announcement';

        var modalHtml = 
            '<div class="modal fade" id="ccpsOverlayModal" tabindex="-1" aria-labelledby="ccpsOverlayTitle" aria-hidden="true">' +
            '  <div class="modal-dialog modal-dialog-centered modal-lg">' +
            '    <div class="modal-content border-0 shadow-lg" style="border-radius: 12px; overflow: hidden;">' +
            '      <div class="modal-header py-2 px-3 bg-light border-0 d-flex justify-content-between align-items-center">' +
            '        <h6 class="modal-title m-0 text-primary fw-bold" id="ccpsOverlayTitle">' +
            '          <i class="fa-solid fa-bullhorn me-2"></i>Announcement' +
            '        </h6>' +
            '        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '      </div>' +
            '      <div class="modal-body p-0 text-center bg-dark">' +
            '        <a href="' + escapeHtml(link) + '" target="_blank" rel="noopener noreferrer" class="d-block">' +
            '          <img src="' + escapeHtml(popup.url) + '" alt="' + escapeHtml(altText) + '" class="img-fluid w-100" style="max-height: 80vh; object-fit: contain;">' +
            '        </a>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '</div>';

        var container = document.createElement('div');
        container.innerHTML = modalHtml;
        document.body.appendChild(container.firstElementChild);

        var modalEl = document.getElementById('ccpsOverlayModal');
        if (modalEl && typeof bootstrap !== 'undefined' && bootstrap.Modal) {
            var modalInstance = new bootstrap.Modal(modalEl);
            modalEl.addEventListener('hidden.bs.modal', function () {
                sessionStorage.setItem('ccps_overlay_dismissed', 'true');
            });
            setTimeout(function () {
                modalInstance.show();
            }, 800);
        }
    }

    // =========================================================================
    // 2. TOP BANNER ('standalone' above carousel OR 'carousel' 1st slide)
    // =========================================================================
    function renderTopBanner(item, mode) {
        var bannerObj = item.image_1 || item.image_2 || item.image_3 || item.image_4 || item.image_5;
        if (!bannerObj || !bannerObj.image_src) return;

        var imgUrl = bannerObj.image_src.image_url || bannerObj.image_src.url;
        var altText = bannerObj.image_src.alt || 'CCPS Banner';
        var linkUrl = bannerObj.image_src.onclick_url || bannerObj.image_src.link || '#';

        if (!imgUrl) return;

        if (mode === 'carousel') {
            var carouselTrack = document.querySelector('#carouselExample1 .carousel-inner, .homebanner .carousel-inner');
            if (carouselTrack) {
                var existingItems = carouselTrack.querySelectorAll('.carousel-item');
                existingItems.forEach(function (ci) {
                    ci.classList.remove('active');
                });

                var newSlide = document.createElement('div');
                newSlide.className = 'carousel-item active ccps-top-slide';
                newSlide.innerHTML =
                    '<a href="' + escapeHtml(linkUrl) + '" target="_blank" rel="noopener noreferrer" class="d-block">' +
                    '  <img src="' + escapeHtml(imgUrl) + '" class="d-block w-100 img-fluid" alt="' + escapeHtml(altText) + '" style="width: 100%; height: auto;">' +
                    '</a>';

                carouselTrack.insertBefore(newSlide, carouselTrack.firstChild);

                var indicators = document.querySelector('#carouselExample1 .carousel-indicators, .homebanner .carousel-indicators');
                if (indicators) {
                    var buttons = indicators.querySelectorAll('button');
                    buttons.forEach(function (b) { b.classList.remove('active'); b.removeAttribute('aria-current'); });

                    var newBtn = document.createElement('button');
                    newBtn.type = 'button';
                    var carouselEl = indicators.closest('.carousel');
                    newBtn.setAttribute('data-bs-target', '#' + (carouselEl && carouselEl.id ? carouselEl.id : 'carouselExample1'));
                    newBtn.setAttribute('data-bs-slide-to', '0');
                    newBtn.className = 'active';
                    newBtn.setAttribute('aria-current', 'true');
                    newBtn.setAttribute('aria-label', 'CCPS Slide');
                    indicators.insertBefore(newBtn, indicators.firstChild);

                    var allBtns = indicators.querySelectorAll('button');
                    for (var i = 0; i < allBtns.length; i++) {
                        allBtns[i].setAttribute('data-bs-slide-to', i.toString());
                        allBtns[i].setAttribute('aria-label', 'Slide ' + (i + 1));
                    }
                }
                return;
            }
        }

        // Default ('standalone') or fallback if no carousel exists on page
        var placeholder = document.getElementById('ccpsTopBannerPlaceholder');
        if (placeholder) {
            placeholder.innerHTML =
                '<div class="container home-page mt-3 mb-3">' +
                '  <div class="container templateBox">' +
                '    <div class="row g-0">' +
                '      <div class="col-12 p-0">' +
                '        <a href="' + escapeHtml(linkUrl) + '" target="_blank" rel="noopener noreferrer" class="d-block w-100">' +
                '          <img src="' + escapeHtml(imgUrl) + '" class="img-fluid w-100 d-block" alt="' + escapeHtml(altText) + '" style="width: 100%; height: auto; border-radius: 3px;">' +
                '        </a>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>';
            placeholder.style.display = 'block';
        }
    }

    // =========================================================================
    // 3. CENTRAL POSTS (960x245px Grid)
    // =========================================================================
    function renderCentralPosts(centralData) {
        var container = document.getElementById('ccpsCentralPostsContainer');
        if (!container) return;

        var layoutType = centralData.ministry_layout_type || '3';
        var layoutSlices = getLayoutSlices(layoutType, centralData);

        if (!layoutSlices || layoutSlices.length === 0) return;

        var html = 
            '<div class="ccps-central-posts-wrapper my-4" style="font-family: \'Noto Sans\', sans-serif;">' +
            '  <div class="d-flex align-items-center mb-3">' +
            '    <h4 class="fw-bold mb-0 text-primary" style="color: #162f6a !important; font-size: 1.4rem;">' +
            '      <i class="fa-solid fa-flag me-2"></i>National Spotlight' +
            '    </h4>' +
            '    <span class="badge bg-primary ms-3" style="font-size: 0.75rem;">CCPS Central Feed</span>' +
            '  </div>' +
            '  <div class="row g-3 align-items-stretch" style="max-width: 960px; margin: 0 auto;">';

        layoutSlices.forEach(function (slice) {
            html += '<div class="' + slice.colClass + '">';
            slice.items.forEach(function (item) {
                html += renderPostItem(item);
            });
            html += '</div>';
        });

        html += '  </div>' +
                '</div>';

        container.innerHTML = html;
        container.style.display = 'block';
    }

    function getLayoutSlices(layoutType, data) {
        var slices = [];
        if (layoutType === '1-1-1') {
            slices.push({ colClass: 'col-12 col-md-4', items: data['ministry_data_1-1-1a'] || [] });
            slices.push({ colClass: 'col-12 col-md-4', items: data['ministry_data_1-1-1b'] || [] });
            slices.push({ colClass: 'col-12 col-md-4', items: data['ministry_data_1-1-1c'] || [] });
        } else if (layoutType === '1-2') {
            slices.push({ colClass: 'col-12 col-md-4', items: data['ministry_data_1-2a'] || [] });
            slices.push({ colClass: 'col-12 col-md-8', items: data['ministry_data_1-2b'] || [] });
        } else if (layoutType === '2-1') {
            slices.push({ colClass: 'col-12 col-md-8', items: data['ministry_data_2-1a'] || [] });
            slices.push({ colClass: 'col-12 col-md-4', items: data['ministry_data_2-1b'] || [] });
        } else {
            // Layout "3" (full-width 960px)
            slices.push({ colClass: 'col-12', items: data['ministry_data_3a'] || [] });
        }
        return slices;
    }

    function renderPostItem(item) {
        if (!item) return '';
        var layout = item.layout;

        if (layout === 'youtube') {
            var yLink = item.youtube_link || '';
            var embedUrl = yLink;
            if (yLink.indexOf('watch?v=') !== -1) {
                embedUrl = yLink.replace('watch?v=', 'embed/');
            }
            return (
                '<div class="card h-100 border-0 shadow-sm" style="height: 245px !important; border-radius: 8px; overflow: hidden;">' +
                '  <iframe src="' + escapeHtml(embedUrl) + '" title="YouTube Video" class="w-100 h-100 border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
                '</div>'
            );
        } else if (layout === 'video') {
            var vLink = item.video_link || '';
            var posterUrl = item.image_src ? (item.image_src.url || item.image_src.image_url || '') : '';
            return (
                '<div class="card h-100 border-0 shadow-sm" style="height: 245px !important; border-radius: 8px; overflow: hidden; background-color: #000;">' +
                '  <video class="w-100 h-100" style="object-fit: cover;" controls preload="metadata" poster="' + escapeHtml(posterUrl) + '">' +
                '    <source src="' + escapeHtml(vLink) + '" type="video/mp4">' +
                '    Your browser does not support the video tag.' +
                '  </video>' +
                '</div>'
            );
        } else if (layout === 'file') {
            var docUrl = item.document ? (item.document.url || '') : '';
            var docAlt = item.document ? (item.document.alt || 'Download Document') : 'Download Document';
            var bgImg = item.image ? (item.image.url || '') : (item.image_src ? item.image_src.url : '');
            return (
                '<div class="card h-100 border-0 shadow-sm position-relative" style="height: 245px !important; border-radius: 8px; overflow: hidden; background-color: #162f6a; color: #fff;">' +
                (bgImg ? '<img src="' + escapeHtml(bgImg) + '" class="w-100 h-100 position-absolute top-0 start-0" style="object-fit: cover; opacity: 0.35;" alt="">' : '') +
                '  <div class="card-body position-relative d-flex flex-column justify-content-between p-3">' +
                '    <div>' +
                '      <i class="fa-solid fa-file-pdf fa-3x text-danger mb-2"></i>' +
                '      <h6 class="card-title fw-bold text-white">' + escapeHtml(docAlt) + '</h6>' +
                '    </div>' +
                '    <a href="' + escapeHtml(docUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-light fw-bold text-primary align-self-start">' +
                '      <i class="fa-solid fa-download me-1"></i> View Document' +
                '    </a>' +
                '  </div>' +
                '</div>'
            );
        } else if (layout === 'audio_file') {
            var aUrl = item.file ? (item.file.url || '') : '';
            var aMime = item.file ? (item.file.mime_type || 'audio/mpeg') : 'audio/mpeg';
            var aImg = item.image ? (item.image.url || '') : '';
            var aAlt = item.image ? (item.image.alt || 'Audio Broadcast') : 'Audio Broadcast';
            return (
                '<div class="card h-100 border-0 shadow-sm position-relative" style="height: 245px !important; border-radius: 8px; overflow: hidden; background-color: #214aab; color: #fff;">' +
                (aImg ? '<img src="' + escapeHtml(aImg) + '" class="w-100 h-100 position-absolute top-0 start-0" style="object-fit: cover; opacity: 0.35;" alt="">' : '') +
                '  <div class="card-body position-relative d-flex flex-column justify-content-between p-3">' +
                '    <div>' +
                '      <i class="fa-solid fa-headphones fa-2x text-warning mb-2"></i>' +
                '      <h6 class="card-title fw-bold text-white">' + escapeHtml(aAlt) + '</h6>' +
                '    </div>' +
                '    <audio controls class="w-100 mt-2">' +
                '      <source src="' + escapeHtml(aUrl) + '" type="' + escapeHtml(aMime) + '">' +
                '      Your browser does not support the audio element.' +
                '    </audio>' +
                '  </div>' +
                '</div>'
            );
        } else {
            // default image_field
            var img = item.image_src ? (item.image_src.url || item.image_src.image_url || '') : '';
            var alt = item.image_src ? (item.image_src.alt || 'CCPS Content') : 'CCPS Content';
            var link = item.image_link || (item.image_src ? (item.image_src.link || item.image_src.onclick_url) : '') || '#';
            return (
                '<div class="card h-100 border-0 shadow-sm overflow-hidden" style="height: 245px !important; border-radius: 8px;">' +
                '  <a href="' + escapeHtml(link) + '" target="_blank" rel="noopener noreferrer" class="d-block w-100 h-100">' +
                '    <img src="' + escapeHtml(img) + '" class="w-100 h-100" style="object-fit: cover; border-radius: 8px;" alt="' + escapeHtml(alt) + '">' +
                '  </a>' +
                '</div>'
            );
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCcps);
    } else {
        initCcps();
    }
})();
