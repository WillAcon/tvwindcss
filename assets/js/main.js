(function (Drupal) {
    'use strict';
    var initialized;
    function init() {
        if(!initialized) {
            initialized = true;
            jQuery(document).ready(function () {
               console.log("ready");
            });
        }
    }

    Drupal.behaviors.someBehavior = {
      attach: function (context, settings) {
          init();
      }
    };
})(window.Drupal);