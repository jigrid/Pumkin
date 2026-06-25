<template>
    <div id="appRoot">
        <!-- Alert Popup -->
        <v-content id="content">
            까르륵 메인 페이지
        </v-content>
    </div>
</template>
<script>
// import AppDrawer from '@/components/AppDrawer';

export default {
    components: {
        // AppDrawer,
    },
    directives: {
	    // clickOutside: vClickOutside.directive
	},
    // beforeRouteEnter (to, from, next) {
    //     next(vm => {
    //         vm.redirectQuest(vm.$bus)
    //     })
    // },
    data () {
        return {
            omsMemoBtnShow: false,
            omsSelectStoreShow : false,
            storeInfo:{},
            scrollHide: true,
            resIsTempPw: null
        }
    },
    mounted() {
        let _this = this;
        document.addEventListener('scroll', _this.scrollMove, true);

    },
    async created () {
    },
    methods: {
    },
    computed: {
    },
    watch: {
        async $route (next) {
            let orderUrl = null,
            url = null;

            url = next.path.substring(1, next.path.lastIndexOf('/'));

            // this.$cookie.remove('orderDayType');
            // this.$cookie.set('OrderWeekType', 'Y');
        }
    }
}
</script>

<style lang="stylus" scoped>
    .setting-fab {
        top:50%!important;
        right:0;
        border-radius:0
    }
    .page-wrapper{
        min-height:calc(100vh - 64px - 50px - 81px );
    }
    .error-popup{
        position: absolute;
        width:100%;
        height:100%;
        left:0;
        top:0;
        z-index:200;
        background:rgba(0,0,0,0.6);
        text-align:center;
        display:flex;
        justify-content:center;
        align-items:center;
        color:#fff;
    }
    .floating{
        width: 90px;
        text-align: right;
        position: fixed;
        top: 96px;
        right: 0px;
        z-index: 4;
        display: inline-flex;
    }
    .floating-btn {
        background-color: #F2A405; // #4AA3C0
        color: #333;
        width: 70px;
        height: 68px;
        border-radius: 50%;
        padding: 9px 0px 0px 0px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24) !important;
        cursor: pointer;
    }
    .floating-btn:hover {
        transform: scale(1.1, 1.1);
        box-shadow: 0 14px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22) !important;
    }
    .floating-btn .v-icon{
        display: block;
    }


	.floatingCoupon{
		right:24px;
		width: 116px;
		height: 40px;
		background-color: #FFC300;
		border-radius: 999px;
	}
	.floatingCoupon .floating-btn{
		display: flex;
		align-items: center;
	    justify-content: center;
	    gap: 4px;
		width: 100%;
		height: 100%;
		padding: 0;
		background-color: unset;
		color: #6B4700;
		font-weight: 400;
		box-shadow: unset !important;
	}
	.floatingCoupon .floating-btn:hover{
		transform: unset;
		box-shadow: unset !important;
	}


	/* 2025-02-18 oms 주문 선택매장 표시 */
    .floatingSelectStore{
		right: 152px;
		width: AUTO;
		height: 40px;
		background-color: #fff;
		border: 1px solid #002F65;
		border-radius: 6px;
		margin: 0 auto;
        padding: 10px;
	}
	.floatingSelectStore-btn{
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 4px;
		width: 100%;
		height: 100%;
		padding: 0;
		background-color: unset;
		color: #002F65;
		font-weight: 400;
		box-shadow: unset !important;
	}
	.floatingSelectStore-btn span{
		font-weight: 700;
	}
	.floatingSelectStore-btn:hover{
		transform: unset;
		box-shadow: unset !important;
	}
</style>
