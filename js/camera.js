// JavaScript Document

$(document).ready(function(){

//load
    $("nav").load("nav.html");
    $("footer").load("footer.html");

//menu
	$(".menu").click(function(){ 
		$("nav").slideToggle();
	});

//menu rwd
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});

//click event
	$(".list").click(function(){
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
    getcon('js/list.json',$(this).data("file"));//點擊當下記錄下變數值
		var _index = $(this).index();
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600); 
	});

//JSON
function getcon(filename, type) { //type影響觸發點擊事件的關鍵，讓程式知道你點擊要觸發列表
        
        $.getJSON(filename, function(data){
                
          $(".content").empty();
                
          $.each(data, function(index, en){ 

              var html = '<!--card-->';
              html += '<div class="card">';
              html += '<a href="#">';
              html += '<div class="imgbox">';
              html += '<img src="'+en.image+'">';
              html += '</div>';
              html += '<h3>'+en.title+'</h3>';
              html += '<span>'+en.material+'</span><br>';
              html += '<span>'+en.size+'</span><br>';
              html += '<span>'+en.year+'</span><br>';
              html += '</a>';
              html += '</div>'//加這行包起上面東西
              
              if(en.type == type){
              $(".content").append(html);} //加這行包起上面東西，將內容以變數html串接，在一筆筆插入section容器中
        });

        });
        return false;
        }


//first but觸發點擊事件
      $(".list").eq(0).addClass("ch_bg");
      $(".list").eq(0).click();

//swiper
	var swiper = new Swiper('.mySwiper', {
        speed:3100,
		    spaceBetween: 0,
        centeredSlides: true,
        autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });

// 點擊第一個分類（活動紀錄）的第一張卡片時，前往 p2.html
  $(document).on('click', 'article .content:first-of-type .card:first-child', function () {
        window.location.href = 'p2.html';
      });

});