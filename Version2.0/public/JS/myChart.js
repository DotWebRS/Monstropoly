 
const DATA_COUNT = 5;
const NUMBER_CFG = {count: DATA_COUNT, min: 0, max: 100};

const data = {
    labels: ['Private Sale', 'Public Sale', 'Liquidity',
    'Marketing', 'Team', 'Advisors', 'Play2Earn'],
    datasets: [
        {
            label: 'Tokenomics',
            data: [13.8, 6, 4, 14, 15, 6, 45.6],
            backgroundColor: ['#f94144', '#faf9f9', '#f8961e', '#f9c74f', '#90be6d', '#43aa8b', '#577590']
        }
    ]
};
let delayed;
const config = {
    type: 'doughnut',
    data: data,
    options: {
        responsive: true,
        plugins: {
        legend: {
            position: 'top',
        }
        }
    },
};
const myChart = new Chart(
    document.getElementById('myChart'),
    config
  );

  $(document).on({
    mouseenter: function(){
        $(this).text('COMING SOON...')
    }
}, '.comingSoon');
  $(document).on({
    mouseenter: function(){
        $(this).text('COMING SOON...')
    },
    mouseleave: function(){
        $(this).text('LAUNCH DAPP')
    }
}, '#launchText');
  $(document).ready(function(){
    let owl = $('.owl-carousel');
    owl.owlCarousel({
        items:2,
        loop:true,
        margin:10,
        autoplay:true,
        autoplayTimeout:2000,
        autoplayHoverPause:true
    });
    $(".owl-carousel").owlCarousel();
});
    