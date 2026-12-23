// JavaScript Document

$(document).ready(function(){

//load 通知自動載入內容
    $("nav").load("nav.html");
    $("footer").load("footer.html");

//menu 漢堡頁資料讀取
	$(".menu").click(function(){ 
		$("nav").slideToggle();
	});

//menu rwd 漢堡頁視窗尺寸偵測
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});

//click event 頁籤切換
	$(".list").click(function(){
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");//按鈕css套用事件
    getcon('js/list.json',$(this).data("file"));//點擊當下記錄下變數值、讀取file
		var _index = $(this).index();//抓出按鈕是第幾個
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600); 
	});//收起所有內容後0.6秒淡入新卡片

//JSON 讀取並組裝卡片getcon
function getcon(filename, type) { //type影響觸發點擊事件的關鍵，讓程式知道你點擊要觸發列表
        
        $.getJSON(filename, function(data){//讀js/list.json
                
          $(".content").empty();//先清空
                
          $.each(data, function(index, en){ //迴圈＋串en資料

              var html = '<!--card-->';
              html += '<div class="card">';
              html += '<a href="#">'; //點擊觸發連結
              html += '<div class="imgbox">';
              html += '<img src="'+en.image+'">';
              html += '</div>';
              html += '<h3>'+en.title+'</h3>';
              html += '<span>'+en.material+'</span><br>';
              html += '<span>'+en.size+'</span><br>';
              html += '<span>'+en.year+'</span><br>';
              html += '</a>';
              html += '</div>'//加這行包起上面東西
              
              if(en.type == type){//如果按下＝顯示的內容ˊ
              $(".content").append(html);} //加這行包起上面東西，將內容以變數html串接，在一筆筆插入section容器中
        });

        });
        return false;
        }


//first but 網頁開啟十自動觸發點擊事件一次
      $(".list").eq(0).addClass("ch_bg");//0=第一顆活動紀錄
      $(".list").eq(0).click();

//swiper 影片輪播
	var swiper = new Swiper('.mySwiper', {
        speed:3100,//滑動速度
		    spaceBetween: 0,
        centeredSlides: true,
        autoplay: {
        delay: 5000,//5秒換下一支影片
        disableOnInteraction: false,//手動移動事件
        },
        pagination: {//給swiper控制
          el: '.swiper-pagination',
          clickable: true,//原點可直接點擊跳頁
        },
        navigation: {//給swiper控制
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });

// 點擊第一個分類（活動紀錄）的第一張卡片時，前往 p2.html
  $(document).on('click', 'article .content:first-of-type .card:first-child', function () {
        window.location.href = 'p2.html';
      });

});