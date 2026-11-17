'use strict';
ajssample.controller('editMenuController', ['$scope', '$http', '$rootScope', '$window', '$filter', function($scope, $http, $rootScope, $window, $filter) {
	
var csrfToken = $('meta[name="_csrf"]').attr('content');
var csrfHeader = $('meta[name="_csrf_header"]').attr('content');

var app = angular.module('ajssample', []);
app.controller('myCtrl', function($scope, $http) {
    $http.defaults.headers.common['X-CSRF-TOKEN'] = csrfToken;
    $http.defaults.headers.common['X-CSRF-HEADER'] = csrfHeader;
});		
	
	$scope.getFormFillValues = function(mainlevel, level1, level2, level3) {
		var formEl = document.getElementById('myForm');
		if (formEl) {
			formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
		} else {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}

		if (mainlevel !== '' && level1 !== '' && level2 !== '' && level3 !== '') {
			$.ajax({
				type: "POST",
				url: "getFormFillValues?mainlevel=" + mainlevel + "&level1=" + level1 + "&level2=" + level2 + "&level3=" + level3,
				beforeSend: function(xhr) {
					xhr.setRequestHeader(csrfHeader, csrfToken);
				},
				headers: {
				    'X-CSRF-TOKEN': csrfToken,
				    'X-XSRF-HEADER' : csrfHeader
				},				
				dataType: 'json',
				contentType: false,
				processData: false,
				success: function(data, status) {
					if (data.message === 'success') {
						$scope.TablefillDetails = data.fillDetails;
						console.log("data.fillDetails.....", data.fillDetails);
						$('#hindiCard_2').show();
						$('#togglehindiCard').prop('checked', true);

						// Explicitly populate input elements for reliable form binding
						$('#mainlevel_desc').val(data.fillDetails.mainlevel_desc || '');
						$('#level1_desc').val(data.fillDetails.level1_desc || '');
						$('#level2_desc').val(data.fillDetails.level2_desc || '');
						$('#level3_desc').val(data.fillDetails.level3_desc || '');
						$('#menu_url').val(data.fillDetails.menu_url || '');
						$('#mainlevel').val(data.fillDetails.mainlevel != null ? data.fillDetails.mainlevel : '');
						$('#level1').val(data.fillDetails.level1 != null ? data.fillDetails.level1 : '');
						$('#level2').val(data.fillDetails.level2 != null ? data.fillDetails.level2 : '');
						$('#level3').val(data.fillDetails.level3 != null ? data.fillDetails.level3 : '');
						$('#status').val(data.fillDetails.status || '');
						$('#mainlevel_desc_hi').val(data.fillDetails.mainlevel_desc_hi || '');
						$('#level1_desc_hi').val(data.fillDetails.level1_desc_hi || '');
						$('#level2_desc_hi').val(data.fillDetails.level2_desc_hi || '');
						$('#level3_desc_hi').val(data.fillDetails.level3_desc_hi || '');

						var target = document.getElementById('myForm');
						if (target) {
							target.scrollIntoView({ behavior: 'smooth', block: 'start' });
						} else {
							window.scrollTo({ top: 0, behavior: 'smooth' });
						}
						setTimeout(function() {
							$('#mainlevel_desc').focus();
						}, 300);
					} else {
						alert('No Data Found');
					}
					$scope.$apply();
				}
			});
		}
	};

}]);

