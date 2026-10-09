import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    objects:[
      {
        id: 1,
        title: 'Министерский мост',
        mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjQtidA" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/1/1.jpg'),
            source: ''
          },
		  {
            url: require('../assets/images/1/2.jpg'),
            source: ''
          },
		  {
            url: require('../assets/images/1/3.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 2,
        title: 'Железнодорожное полотно',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjOHjGB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/2/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 3,
        title: 'Столб телефонно-телеграфной линии',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjOX8WA" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/3/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 4,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjOt6xB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/4/1.jpg'),
            source: ''
          },
          {
            url: require('../assets/images/4/2.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 5,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjOx7tD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/5/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 6,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSAS8D" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/6/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 7,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSQmKB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/7/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 8,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSQmKB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/8/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 9,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSQmKB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/9/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 10,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSQmKB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/10/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 11,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSaroB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/11/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 12,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSeC0C" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/12/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 13,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSqKHD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/13/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 14,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSqKHD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/14/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 15,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSqKHD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/15/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 16,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/16/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 17,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/17/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 18,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/18/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 19,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/19/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 20,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/20/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 21,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/21/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 22,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/22/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 23,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSBecB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/23/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 24,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSRo1A" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/24/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 25,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSRo1A" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/25/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 26,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSbQSA" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/26/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 27,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSfFKD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/27/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 28,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSfFKD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/28/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 29,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSrHdB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/29/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 30,
        title: 'Указатель',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSCY9C" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/30/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
      {
          id: 31,
          title: 'Железнодорожная станция Чирча',
          mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNnNvmtD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
          description: '',
          images:[],
          comments:[]
        },
	  {
        id: 32,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/32/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 33,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/33/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 34,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/34/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 35,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/35/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 36,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/36/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 37,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/37/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 38,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/38/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 39,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/39/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 40,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/40/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 41,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/41/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 42,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/42/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 43,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/43/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 44,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/44/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 45,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/45/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 46,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/46/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 47,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSSWWC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/47/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 48,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSsT2D" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/48/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 49,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSw9~D" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/49/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 50,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSw9~D" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/50/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 51,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSHVWD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/51/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 52,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSHVWD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/52/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 53,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSHVWD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/53/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 54,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSHVWD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/54/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 55,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSHVWD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/55/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 56,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSTdoB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/56/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 57,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSTdoB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/57/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 58,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSTdoB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/58/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 59,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSdAGC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/59/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 60,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSdAGC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/60/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 61,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjSdAGC" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/61/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 62,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjShLcB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/62/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 63,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjStsDB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/63/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 64,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjShLcB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/64/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 65,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjWAd8A" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/65/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 66,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjWAd8A" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/66/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	  {
        id: 67,
        title: 'Столб телефонно-телеграфной линии',
		mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjWAd8A" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/67/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	    {
        id: 68,
        title: 'Столб телефонно-телеграфной линии',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CCUNjWEtCB" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/68/1.jpg'),
            source: ''
          },
        ],
        comments:[]
      },
	    {
        id: '93-0',
        number: 2,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Периметральное ограждение',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuVvQn1" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Вся территория лагеря окружена ограждением — забором из колючей проволоки высотой более трёх метров, предназначенным для предотвращения побегов заключённых. По обе стороны от основного ограждения, на расстоянии около пяти метров, располагались два невысоких деревянных барьера, обозначавших границы запретной зоны, которая находилась под постоянным наблюдением вооружённой охраны с вышек. </p><p>Поскольку лагпункт № 93 считался относительно спокойным, вероятно, здесь было решено использовать для обозначения запретной зоны деревянные барьеры вместо дополнительных рядов колючей проволоки. </p><p>В наши дни ограждение сохранилось почти в первоначальном виде, однако отдельные участки основного забора накренились или упали из-за неустойчивости грунта. Колючая проволока также сохранилась, хотя за прошедшие десятилетия покрылась ржавчиной. </p>',
        images:[
          {
            url: require('../assets/images/l93/0/1.jpg'),
            source: ''
          },
          {
            url: require('../assets/images/l93/0/3.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/0/2.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/enceinte_portail.php'
          },
        ],
      },
	    {
        id: '93-1',
        number: 30,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Железная дорога',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526597803!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE80dERIZWc.!2m2!1d65.69861539340216!2d71.77023675509773!3f173.7303006214467!4f-6.914811466237936!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqVADKX" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Железная дорога была одновременно и средством доставки заключённых в лагеря, и главным местом их принудительного труда. Вместе с тем именно вдоль строящейся магистрали происходили многочисленные встречи и столкновения между коренными жителями Севера и системой ГУЛАГа.</p>',
        images:[
          {
            url: require('../assets/images/l93/1/1.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/rails.php'
          },
        ],
      },
	    {
        id: '93-2',
        number: 9,
        safety: 'полная сохранность',
        plan:'',
        title: 'Хвойная аллея',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791525802295!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE9fS0RKM0FF!2m2!1d65.69730752202334!2d71.76584547081073!3f87.57315397591563!4f1.9346635862911086!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqBzT19" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Центральная дорога в лагпункте обрамлена хвойной аллеей. Историю её возникновения описал бывший заключенный этого лагпункта Иван Дмитриевич Марманов в своей книге «Страна деревянного Солнца» (Тюмень, 2008): </p><p> «Инженерно-мостовику Бутусову Вадиму Осиповичу пришла в голову мысль посадить в лагере аллею из деревьев хвойных пород. По сторонам дороги будут проходить осушительные кюветы с пологими откосами, за кюветами по сторонам дороги будут посажены ели. Перед бараками, перед всеми сооружениями будут переброшены ажурные мостики с овальными перилами. </p><p>Руководство лагеря сразу не дало разрешения на посадку аллеи, ссылаясь на законы охраны и надзора. Деревья в зоне не позволяют часовому с вышки определить человек это или дерево. </p><p>Когда начальник лагеря и оперуполномоченный рассмотрели эскиз обустройства территории лагеря, то их охватило желание как можно скорее превратить эту идею в жизнь. </p><p>Бесконвойные привезли елей, все как на подбор — по метр двадцать высотой с красивыми кронами. Когда работы были закончены, то было чем полюбоваться. Любоваться приезжали большие чины из других лагерей, и даже прокурор стройки высказал одобрение». </p><hr><br><p>Во многих лагерях Строек № 501–503 территория была разделена центральной дорогой на две примерно равные части. Однако в лагпункте № 93 эта аллея была устроена с особой тщательностью. Как вспоминал один из бывших заключённых, по инициативе инженера заключённым разрешили высадить вдоль неё хвойные деревья, чтобы сделать лагерь более благоустроенным и придать ему неповторимый облик. </p><p>Тот же инженер предложил настелить на аллее деревянный настил, который позволял бы пользоваться дорогой в любое время года. Был ли этот замысел полностью осуществлён, неизвестно: до наших дней настил не сохранился. Зато хорошо видны глубокие водоотводные канавы, проложенные по обеим сторонам аллеи, а также небольшие мостики, по которым их можно было переходить. </p><p>Центральная аллея начиналась у лагерных ворот и являлась главной дорогой лагеря. Она вела непосредственно к кухне и столовой. От неё по мостикам через водоотводные канавы можно было попасть к баракам и другим лагерным сооружениям. </p><p>Лагерь был построен на заболоченной, насыщенной водой почве. Благодаря небольшой насыпи, хорошему дренажу и плотной утрамбовке грунта центральная аллея оставалась наиболее устойчивым участком территории. Кроме того, растительность здесь разрослась значительно меньше, чем в других местах лагеря. </p>',
        images:[
          {
            url: require('../assets/images/l93/2/1.jpg'),
            source: 'https://yamal.ch/source/html/allee.php'
          },
          {
            url: require('../assets/images/l93/2/2.jpg'),
            source: 'https://yamal.ch/source/html/allee.php'
          },
          {
            url: require('../assets/images/l93/2/2_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/2/3_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/2/4_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/2/5_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/2/6_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/allee.php'
          },
        ],
      },
	    {
        id: '93-3',
        number: 29,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Здание путевых обходчиков',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuZVV~m" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Здание расположено рядом с путевым развитием разъезда Щучий, примерно в 150 метрах от бараков охраны и обслуживающего персонала. </p><p>Оно состоит из трёх помещений: небольшого тамбура, просторной комнаты с окнами, выходящими на железнодорожные пути, и небольшого помещения в задней части здания. Все три помещения отапливались одной большой кирпичной печью с двумя топками, расположенными по обе стороны дымохода. </p><p>Отсутствие каких-либо сохранившихся элементов внутреннего оборудования не позволяет с уверенностью определить назначение каждого помещения. Однако расположение здания у железнодорожных путей свидетельствует о том, что оно было связано с эксплуатацией железной дороги. </p><p>В отличие от других станций, разъезд Щучий не планировался как крупный железнодорожный узел. Его основным назначением было обеспечение разъезда встречных поездов на участке между станциями Ивлевская и Надым. </p><p>После закрытия лагеря и прекращения строительства железной дороги здание продолжало использоваться. Об этом свидетельствует установленная здесь металлическая печь, изготовленная из пустой бочки. </p><p>Часть наружных стен позднее была разобрана: древесину использовали либо как топливо, либо как строительный материал. </p>',
        images:[
          {
            url: require('../assets/images/l93/3/1.jpg'),
            source: 'https://yamal.ch/source/html/bat_croisement.php'
          },
          {
            url: require('../assets/images/l93/3/DJI_20260711144925_0210_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8880_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8881_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8882_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8883_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8884_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8885_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8886_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8887_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8888_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8889_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8890_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8891_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/3/IMG_8892_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bat_croisement.php'
          },
        ],
      },
	    {
        id: '93-4',
        number: 35,
        safety: 'полная утрата',
        plan:'',
        title: 'Пост стрелочника',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526772676!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE9vdDJIRmc.!2m2!1d65.69870649111891!2d71.77015161321283!3f82.59336366652495!4f-26.909988505275024!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuZ6XPU" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>На южном конце разъездного пути станции Щучье, у стрелочного перевода, находилась небольшая будка, построенная непосредственно на железнодорожной насыпи. Это было укрытие для дежурного стрелочного поста, отвечавшего за перевод стрелки, а также за управление входным и выходным сигналами в направлении Надыма. </p><p>Сооружение представляло собой простое прямоугольное помещение с окном, обращённым к железнодорожному пути, и небольшой кирпичной печью. Сегодня будка полностью исчезла — о её расположении свидетельствуют только сохранившиеся фундаменты. </p><p>Со своего поста стрелочник мог вручную переводить стрелку. Кроме того, с помощью системы тросов он управлял семафором, который показывал положение стрелочного перевода. Этот сигнал, ныне разрушенный, находился в нескольких десятках метров южнее будки. Между будкой и семафором располагалось промежуточное устройство для передачи движения тросов. </p>',
        images:[
          {
            url: require('../assets/images/l93/4/DJI_20260711145113_0211_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145121_0212_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145128_0213_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145139_0214_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/poste_aiguilleur.php'
          },
        ],
      },
	    {
        id: '93-36',
        number: 36,
        safety: 'полная сохранность',
        plan:'',
        title: 'Шкив',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526688159!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE80dERIZWc.!2m2!1d65.69861539340216!2d71.77023675509773!3f85.57022841872337!4f-23.70130679258513!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqZfXLO" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: 'Шкиф для удалённого управления семафором с помощью 2-х тросов',
        images:[
          {
            url: require('../assets/images/l93/4/DJI_20260711145113_0211_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145121_0212_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145128_0213_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145139_0214_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/DJI_20260711145554_0222_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/IMG_8873_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/IMG_8874_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/IMG_8875_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/IMG_8876_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/IMG_8877_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/4/IMG_8878_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/poste_aiguilleur.php'
          },
        ],
      },
	    {
        id: '93-5',
        number: 33,
        safety: 'полная сохранность',
        plan:'',
        title: 'Здание путевых обходчиков',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuZn4-F" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/5/DJI_20260711150128_0254_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711145947_0243_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711145952_0244_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711145957_0245_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150003_0246_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150009_0247_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150020_0248_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150036_0249_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150051_0250_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150103_0251_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150106_0252_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/DJI_20260711150113_0253_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/5/1.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/2.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/3.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/4.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/5.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/6.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/7.jpg'),
            source: 'Ковтунов Никоалй'
          },
          {
            url: require('../assets/images/l93/5/8.jpg'),
            source: 'Ковтунов Никоалй'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-6',
        number: 26,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Сарай',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuZr4pD" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/6/DJI_20260711144446_0190_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144458_0191_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144512_0192_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144515_0193_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144538_0194_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144554_0195_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144556_0196_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144559_0197_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144607_0198_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/DJI_20260711144614_0199_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/IMG_8893_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/IMG_8894_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/IMG_8895_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/IMG_8896_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/6/IMG_8897_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-7',
        number: 27,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Ларек для вольнонаемных',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuZzQ3Y" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/7/DJI_20260711144641_0200_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144645_0201_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144659_0203_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144702_0202_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144716_0204_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144720_0205_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144747_0206_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144756_0207_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144807_0208_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/DJI_20260711144857_0209_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/IMG_2782_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/IMG_2783_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/IMG_2784_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/IMG_2785_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/7/IMG_2786_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-8',
        number: 25,
        safety: 'полная утрата',
        plan:'',
        title: 'Уборная для вольнонаемных',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTuZ7OYA" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/8/DJI_20260711144420_0189_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/DJI_20260711144253_0183_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/DJI_20260711144310_0184_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/DJI_20260711144320_0185_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/DJI_20260711144328_0186_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/DJI_20260711144347_0187_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/DJI_20260711144401_0188_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2789_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2790_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2791_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2792_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2793_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2794_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2795_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/8/IMG_2796_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-9',
        number: 24,
        safety: 'полная утрата',
        plan:'',
        title: 'Казарма',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6APki" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/9/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-10',
        number: 19,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Конюшня',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6IMn2" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/10/DJI_20260711140113_0109_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140119_0110_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140124_0111_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140147_0112_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140153_0113_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140157_0114_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140208_0115_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/DJI_20260711140222_0116_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/IMG_2821_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/IMG_2822_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/IMG_8936_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/IMG_8937_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/IMG_8938_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/10/IMG_8940_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
      {
        id: '93-11',
        number: 23,
        safety: 'значительная сохранность',
        plan:'',
        title: '4-х квартирный дом',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6MV-f" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/11/DJI_20260711144009_0174_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711143918_0170_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711143936_0171_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711143950_0172_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144000_0173_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144021_0175_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144031_0176_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144036_0177_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144043_0178_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144106_0179_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144121_0180_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/DJI_20260711144130_0181_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8899_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8900_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8901_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8902_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8903_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8904_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8905_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8906_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8907_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8908_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8909_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8910_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8911_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8912_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8913_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/11/IMG_8914_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-12',
        number: 22,
        safety: 'значительная сохранность',
        
        plan:require('../assets/images/l93/12/plan-clean.png'),
        title: '2-х квартирный дом',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6Q6pL" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/12/ot3yhxfq21jz7x0yqwjir1v5v338144q-161.jpg'),
            source: 'Рисунок из фондов ГАЯНАО'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140655_0126_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140710_0127_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140726_0128_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140737_0129_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140742_0130_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140747_0131_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140752_0132_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140806_0133_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140820_0134_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/DJI_20260711140833_0135_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2797_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2798_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2799_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2800_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2801_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2802_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2803_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_2804_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8915_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8917_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8918_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8919_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8920_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8921_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8922_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8923_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8924_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/12/IMG_8926_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-13',
        number: 21,
        safety: 'полная утрата',
        plan:'',
        title: 'Склад',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6YMlH" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/13/DJI_20260711141236_0145_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141329_0146_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141345_0147_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141359_0148_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141529_0149_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141541_0150_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141557_0151_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141607_0152_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141619_0153_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/DJI_20260711141629_0154_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2805_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2806_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2807_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2808_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2809_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2810_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2811_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/13/IMG_2812_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-14',
        number: 20,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Здание',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6Y-0i" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/14/DJI_20260711140904_0136_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711140911_0137_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711140918_0138_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711140949_0139_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711141007_0140_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711141025_0141_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711141043_0142_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711141053_0143_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/DJI_20260711141119_0144_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2813_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2814_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2815_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2816_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2817_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2818_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2819_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/14/IMG_2820_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/bats_nord.php'
          },
        ],
      },
	    {
        id: '93-15',
        number: 5,
        safety: 'полная утрата',
        plan:require('../assets/images/l93/15/B9_plan.jpg'),
        title: 'Уборная',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqBj-Oz" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>В северо-западном углу лагерной зоны, отдельно от остальных построек, располагалась уборная. Она состояла из двух небольших вытянутых помещений без окон, с простой дощатой крышей, устроенной над выгребной ямой. </p><p>Войдя внутрь, можно было увидеть деревянный настил пола, закрывавший яму, и расположенную вдоль стены скамью. Вероятно, в ней были сделаны отверстия для пользования уборной. </p><p>Две совершенно одинаковые по конструкции уборные были построены рядом друг с другом. Одна из них сегодня полностью разрушена. От второй сохранились только две стены, поддерживающие остатки крыши; дверь также не сохранилась. </p>',
        images:[
          {
            url: require('../assets/images/l93/15/DJI_20260711135449_0091_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/DJI_20260711135404_0088_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/DJI_20260711135409_0089_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/DJI_20260711135435_0090_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/DJI_20260711135518_0092_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/DJI_20260711135522_0093_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8807_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8808_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8809_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8810_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8811_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8812_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8813_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8814_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8815_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/15/IMG_8816_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B9.php'
          },
        ],
      },
	    {
        id: '93-16',
        number: 14,
        safety: 'полная сохранность',
        plan:require('../assets/images/l93/16/B3_plan.jpg'),
        title: 'Шизо',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791525030222!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE9fS3ZrU1E.!2m2!1d65.69791996475806!2d71.76691390180254!3f30.19121570677356!4f-6.664547117149027!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqN56OT" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Это фактически «тюрьма в тюрьме», куда помещали на несколько дней заключенных, нарушивших лагерный режим (совершение преступления внутри лагеря и превращение в подследственного, отказ от работы, невыполнение требований администрации, конфликт с другими заключенными и т.д.). </p><p>Во время «сучьевой войны» в штрафные изоляторы временно, с целью защиты администрации, помещали заключенных, отказавшихся от «воровского закона», если им грозило убийство «блатными». </p> <p>Суточная норма питания – 400 г хлеба и вода. В холодную погоду здесь топить нечего, тепло от печи проникало в камеры через отверстия над обитыми изнутри железом дверями. Надзиратель находился в центральном помещении возле печи. В связи с тем, что нахождение в изоляторе приводило к истощению и потере сил (заключенный «доходил»), попадание сюда было для невольников крайне нежелательным. </p><hr><br><p>В северо-восточном углу лагерной зоны, отделённый от остальной территории собственной оградой из колючей проволоки, располагался дисциплинарный изолятор. Небольшая дверь в общей лагерной ограде позволяла охране напрямую проходить к нему от своих бараков, не используя главный вход. </p><p>Полностью построенное из брёвен, это здание было самым капитальным сооружением во всём лагере. Вход в него осуществлялся через тамбур (Б3-1), выполнявший роль теплового шлюза. </p><p>Слева от тамбура находилось небольшое помещение (Б3-2), служившее раздевалкой. Вдоль стены был установлен ряд вбитых гвоздей, на которые можно было вешать одежду, оружие и другие предметы. </p><p>Справа располагалось помещение для охраны (Б3-3) — единственная комната в изоляторе, оборудованная печью. Из неё был доступ к трём помещениям для содержания заключённых: двум узким одиночным камерам (Б3-5 и Б3-6), в которых из обстановки имелась только деревянная лавка вдоль стены, и одной более просторной камере (Б3-4), рассчитанной на несколько человек; в центре последней также находилась скамья. </p><p>Все три камеры имели небольшие высоко расположенные окна с металлическими решётками, выходившие наружу, а также закрытое решёткой отверстие над дверью для вентиляции. Двери, изнутри обитые металлическими листами, запирались двумя массивными железными засовами. </p>',
        images:[
          {
            url: require('../assets/images/l93/16/DJI_20260711133406_0046_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/ot3yhxfq21jz7x0yqwjir1v5v338144q-169.jpg'),
            source: 'Гриценко В.Н., 1988 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133330_0043_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133334_0044_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133358_0045_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133420_0047_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133436_0048_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133458_0049_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/DJI_20260711133506_0050_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8633_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8634_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8635_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8636_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8637_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8638_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8639_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8640_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8641_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8642_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8644_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8645_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8646_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8647_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8648_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8649_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8650_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8651_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8652_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8653_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8664_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8665_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/16/IMG_8666_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B3.php'
          },
        ],
      },
	    {
        id: '93-17',
        number: 11,
        safety: 'полная утрата',
        plan:require('../assets/images/l93/17/B5_plan.jpg'),
        title: 'Северный барак',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqNBPI7" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Это здание, в котором спали и отдыхали заключенные. Размеры жилого барака около 10 м х 20 м. Разделен на две равные части, в каждой из которых было по две кирпичных дровяных печи. У каждой половины барака был свой вход с тамбуром. В каждом тамбуре имелся умывальник, пользоваться которым могли несколько человек одновременно. </p><p>Деревянные нары располагались в данном случае в два яруса по типу «вагонка». Бывали бараки с нарами в три яруса. Длина каждой из нар – около 165 см, ширина – около 60 см. </p><p>Снаружи и внутри бараки были оштукатурены и побелены. Внутри барака поверх побелки рисовалась т.н. филенка – узкая полоска-орнамент обычно синего или розового цвета. Кроме того, часто в жилых бараках, как и в бараках другого назначения (например, в бараке-клубе) самодеятельные художники из заключенных рисовали фрески в виде репродукций картин классиков. Это делалось не по приказу администрации, а по желанию заключенных как-то скрасить бытие. </p><p>В одном бараке находились осужденные по самым разным статьям: политические, бытовики, уголовники. Всего около 100 человек. </p><hr><br><p>В лагере, вероятно, находилось три барака, предназначенных для проживания заключённых. Их легко определить, поскольку это были самые крупные сооружения на территории лагеря. </p><p>Из трёх бараков один практически полностью исчез (северный барак). От него сохранился только фундамент. Все остальные элементы конструкции были разобраны и использованы либо как дрова, либо для строительства других сооружений в другом месте. </p><p>Второй барак частично разрушен (восточный барак). В 2019 году он не был подробно исследован. </p><p>Третий барак (западный) сохранился значительно лучше. Именно он описывается ниже. Следует отметить, что восточный барак был очень похож на западный: такие сооружения строились по единым нормам и из заранее подготовленных элементов — от брёвен до дверей и окон (см. страницу, посвящённую строительным технологиям). </p><p>Западный барак имел размеры 17 метров в длину (без учёта тамбуров) и 8,5 метра в ширину. Два входа располагались с противоположных торцевых сторон здания. В спальные помещения можно было попасть через тамбуры — важные элементы конструкции, позволявшие уменьшить потери тепла между внутренним и внешним пространством. </p><p>Внутреннее пространство барака было разделено на два равных по размеру спальных помещения, каждое из которых отапливалось двумя кирпичными печами. В центре помещений и вдоль стен располагались двухъярусные нары, в основном типа вагонка. По их количеству можно предположить, что в одном спальном помещении размещалось около 50 заключённых, а всего в одном бараке — около 100 человек. </p><p>Однако эта вместимость могла увеличиваться при необходимости: сохранилось немало свидетельств о переполненных бараках. </p>',
        images:[
          {
            url: require('../assets/images/l93/17/DJI_20260711134746_0068_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/17/DJI_20260711134801_0069_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/17/DJI_20260711134809_0070_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/17/DJI_20260711134818_0071_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/17/DJI_20260711134835_0072_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B458.php'
          },
        ],
      },
	    {
        id: '93-18',
        number: 12,
        safety: 'частичная сохранность',
        plan:require('../assets/images/l93/18/B5_plan.jpg'),
        title: 'Восточный барак',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526155173!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE92Ti00dndF!2m2!1d65.69769213943864!2d71.7666189307613!3f79.77821270357771!4f-14.937297251271758!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqNBM2t" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Это здание, в котором спали и отдыхали заключенные. Размеры жилого барака около 10 м х 20 м. Разделен на две равные части, в каждой из которых было по две кирпичных дровяных печи. У каждой половины барака был свой вход с тамбуром. В каждом тамбуре имелся умывальник, пользоваться которым могли несколько человек одновременно. </p><p>Деревянные нары располагались в данном случае в два яруса по типу «вагонка». Бывали бараки с нарами в три яруса. Длина каждой из нар – около 165 см, ширина – около 60 см. </p><p>Снаружи и внутри бараки были оштукатурены и побелены. Внутри барака поверх побелки рисовалась т.н. филенка – узкая полоска-орнамент обычно синего или розового цвета. Кроме того, часто в жилых бараках, как и в бараках другого назначения (например, в бараке-клубе) самодеятельные художники из заключенных рисовали фрески в виде репродукций картин классиков. Это делалось не по приказу администрации, а по желанию заключенных как-то скрасить бытие. </p><p>В одном бараке находились осужденные по самым разным статьям: политические, бытовики, уголовники. Всего около 100 человек. </p><hr><br><p>В лагере, вероятно, находилось три барака, предназначенных для проживания заключённых. Их легко определить, поскольку это были самые крупные сооружения на территории лагеря. </p><p>Из трёх бараков один практически полностью исчез (северный барак). От него сохранился только фундамент. Все остальные элементы конструкции были разобраны и использованы либо как дрова, либо для строительства других сооружений в другом месте. </p><p>Второй барак частично разрушен (восточный барак). В 2019 году он не был подробно исследован. </p><p>Третий барак (западный) сохранился значительно лучше. Именно он описывается ниже. Следует отметить, что восточный барак был очень похож на западный: такие сооружения строились по единым нормам и из заранее подготовленных элементов — от брёвен до дверей и окон. </p><p>Западный барак имел размеры 17 метров в длину (без учёта тамбуров) и 8,5 метра в ширину. Два входа располагались с противоположных торцевых сторон здания. В спальные помещения можно было попасть через тамбуры — важные элементы конструкции, позволявшие уменьшить потери тепла между внутренним и внешним пространством. </p><p>Внутреннее пространство барака было разделено на два равных по размеру спальных помещения, каждое из которых отапливалось двумя кирпичными печами. В центре помещений и вдоль стен располагались двухъярусные нары, в основном типа вагонка. По их количеству можно предположить, что в одном спальном помещении размещалось около 50 заключённых, а всего в одном бараке — около 100 человек. </p><p>Однако эта вместимость могла увеличиваться при необходимости: сохранилось немало свидетельств о переполненных бараках. </p>',
        images:[
          {
            url: require('../assets/images/l93/18/DJI_20260711134537_0063_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/DJI_20260711134545_0064_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/DJI_20260711134558_0065_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/DJI_20260711134643_0066_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/DJI_20260711134652_0067_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8714_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8715_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8716_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8717_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8718_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8719_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8720_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8721_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8722_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8723_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8724_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8725_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8726_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8727_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8728_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8729_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8730_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8731_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8733_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/18/IMG_8734_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B458.php'
          },
        ],
      },
	    {
        id: '93-19',
        number: 10,
        safety: 'значительная сохранность',
        plan:require('../assets/images/l93/19/B5_plan.jpg'),
        title: 'Западный барак',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526363973!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE9fS2lnemdF!2m2!1d65.69759820046971!2d71.76639323369817!3f321.9115595887822!4f-6.827409556499177!5f0.4000000000000002" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6uB8E" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Это здание, в котором спали и отдыхали заключенные. Размеры жилого барака около 10 м х 20 м. Разделен на две равные части, в каждой из которых было по две кирпичных дровяных печи. У каждой половины барака был свой вход с тамбуром. В каждом тамбуре имелся умывальник, пользоваться которым могли несколько человек одновременно. </p><p>Деревянные нары располагались в данном случае в два яруса по типу «вагонка». Бывали бараки с нарами в три яруса. Длина каждой из нар – около 165 см, ширина – около 60 см. </p><p>Снаружи и внутри бараки были оштукатурены и побелены. Внутри барака поверх побелки рисовалась т.н. филенка – узкая полоска-орнамент обычно синего или розового цвета. Кроме того, часто в жилых бараках, как и в бараках другого назначения (например, в бараке-клубе) самодеятельные художники из заключенных рисовали фрески в виде репродукций картин классиков. Это делалось не по приказу администрации, а по желанию заключенных как-то скрасить бытие. </p><p>В одном бараке находились осужденные по самым разным статьям: политические, бытовики, уголовники. Всего около 100 человек. </p><hr><br><p>В лагере, вероятно, находилось три барака, предназначенных для проживания заключённых. Их легко определить, поскольку это были самые крупные сооружения на территории лагеря. </p><p>Из трёх бараков один практически полностью исчез (северный барак). От него сохранился только фундамент. Все остальные элементы конструкции были разобраны и использованы либо как дрова, либо для строительства других сооружений в другом месте. </p><p>Второй барак частично разрушен (восточный барак). В 2019 году он не был подробно исследован. </p><p>Третий барак (западный) сохранился значительно лучше. Именно он описывается ниже. Следует отметить, что восточный барак был очень похож на западный: такие сооружения строились по единым нормам и из заранее подготовленных элементов — от брёвен до дверей и окон (см. страницу, посвящённую строительным технологиям). </p><p>Западный барак имел размеры 17 метров в длину (без учёта тамбуров) и 8,5 метра в ширину. Два входа располагались с противоположных торцевых сторон здания. В спальные помещения можно было попасть через тамбуры — важные элементы конструкции, позволявшие уменьшить потери тепла между внутренним и внешним пространством. </p><p>Внутреннее пространство барака было разделено на два равных по размеру спальных помещения, каждое из которых отапливалось двумя кирпичными печами. В центре помещений и вдоль стен располагались двухъярусные нары, в основном типа вагонка. По их количеству можно предположить, что в одном спальном помещении размещалось около 50 заключённых, а всего в одном бараке — около 100 человек. </p><p>Однако эта вместимость могла увеличиваться при необходимости: сохранилось немало свидетельств о переполненных бараках. </p>',
        images:[
          {
            url: require('../assets/images/l93/19/DJI_20260711131333_0007_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711131352_0008_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711131418_0009_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711131430_0010_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711134856_0073_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711134936_0075_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711134947_0076_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711135015_0077_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711135033_0078_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711135051_0079_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711135129_0080_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711135143_0081_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/DJI_20260711135202_0082_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8735_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8736_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8737_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8738_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8739_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8740_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8741_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8742_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8743_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8744_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8745_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8746_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8747_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8748_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8749_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8750_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8751_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8752_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8753_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8754_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8755_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8756_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8757_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8758_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8759_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8760_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8761_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8762_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8763_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8764_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8765_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8766_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8767_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8768_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8769_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8770_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/19/IMG_8771_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B458.php'
          },
        ],
      },
	    {
        id: '93-20',
        number: 4,
        safety: 'значительная сохранность',
        plan:require('../assets/images/l93/20/B6_plan.jpg'),
        title: 'Кухня',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6yENh" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Ранее была соединена со столовой, руины которой сейчас у вас под ногами. </p><p>В котлах варилась горячая пища (супы, каши, макароны, чай). От отверстий над котлами шли небольшие деревянные желоба, по которым подвешенную к кухне воду наливали в котлы. </p><p>Над окном раздачи со стороны столовой имелась фреска – натюрморт с пожеланием приятного аппетита. Это было общим правилом всех лагпунков 501-й стройки. </p><p>Пища была довольно однообразной и примитивной. Мясо представляло из себя солонину, и его было мало. Суточная норма хлеба колебалась от 600 г до 1500 г в зависимости от тяжести труда. Хлеб в большинстве случаев был очень низкого качества. В том числе порою перенасыщенным влагой настолько, что при сильном сжимании в руке из него капала жижа. Чай имел символическую заварку. Тем не менее, калорийность питания была достаточной для того, чтобы заключенные могли выполнять рабочую норму. Голодали только в штрафном изоляторе. Поварами работали сами заключенные. Быть поваром, хлеборезчиком, а также занимать любую должность, исключающую участие в общих работах, являлось привилегией. </p><hr><br><p>Кухня была одним из важнейших объектов лагерной инфраструктуры и имела довольно значительные размеры. Она состояла из шести помещений. </p><p>Именно в большом центральном помещении (Б6-2) готовилась пища: варка производилась в трёх котлах, установленных над тремя расположенными рядом топками. Топливо для печей подавалось из узкого коридора (Б6-3), где, вероятно, хранился запас дров. </p><p>Назначение остальных помещений трудно установить с полной уверенностью. Можно предположить, что помещения Б6-4 и Б6-5 использовались как склады для хранения продуктов. </p><p>В помещении Б6-1 находились два небольших квадратных окошка-раздаточных люка, расположенных на высоте 130 см от пола и имевших выступающие края: один выходил в основное помещение Б6-2, другой — наружу. Через эти люки пища выдавалась заключённым, ожидавшим снаружи. </p><p>Вероятно, зеки принимали пищу в столовой, располагавшейся рядом с кухней. </p>',
        images:[
          {
            url: require('../assets/images/l93/20/DJI_20260711135658_0098_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135559_0094_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135611_0095_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135620_0096_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135643_0097_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135706_0099_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135715_0100_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/DJI_20260711135743_0101_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8774_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8775_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8776_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8777_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8779_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8780_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8781_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8782_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8783_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8784_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8785_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8786_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8787_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8788_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8789_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8790_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8791_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8792_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8793_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8794_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8795_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8796_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8797_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8798_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8799_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8800_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8801_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8802_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8803_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8804_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8805_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/20/IMG_8806_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B6.php'
          },
        ],
      },
	    {
        id: '93-21',
        number: 3,
        safety: 'полная утрата',
        plan:'',
        title: 'Столовая',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6yENh" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Назначение этого здания, полностью разрушившегося к настоящему времени, трудно установить с уверенностью. Однако его близость к кухне позволяет предположить, что это была столовая. В 93-м лагере только эти два сооружения расположены настолько близко друг к другу. </p><p>Возможно, узкое пространство между ними было перекрыто общей крышей. Именно на это пространство выходили раздаточные люки, через которые заключённым выдавали положенную им пищу. Здесь они, вероятно, выстраивались в очередь, после чего проходили в столовую для приёма пищи. </p><p>Размеры здания (почти 15 метров в длину и 6,5 метра в ширину) позволяли одновременно разместить около ста человек — на скамьях, установленных по обе стороны длинных столов. Примечательно, что это число соответствует вместимости одного барака для заключённых. </p><p>Известно, что все обитатели лагеря не принимали пищу одновременно. Рабочие бригады обслуживались по очереди. </p><p>Существование столовой именно в этом месте лагеря также подтверждается свидетельством И. Д. Марманова. </p>',
        images:[],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B14.php'
          },
        ],
      },
	    {
        id: '93-22',
        number: 13,
        safety: 'значительная сохранность',
        plan:require('../assets/images/l93/22/B2_plan.jpg'),
        title: 'Ларек',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526028459!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE9vdDJ5VXc.!2m2!1d65.69767166113402!2d71.76718878882299!3f116.71647806172109!4f-13.006788353171714!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6BFkT" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Это здание, состоявшее из двух помещений, вероятно, выполняло двойную функцию: здесь располагались лагерный ларёк и склад. </p><p>В первом помещении (Б2-1), служившем ларьком, заключённые могли приобрести некоторые продукты и товары, позволявшие улучшить повседневный быт: хлеб, сахар, табак и другие необходимые вещи. </p><p>Второе помещение, вероятно, использовалось как склад для товаров, продававшихся на месте, а также для хранения личных вещей заключённых, которые изымались у них при прибытии в лагерь. Окно этого помещения было оборудовано металлической решёткой, чтобы предотвратить хищения. </p><p>Изначально два помещения были разделены лёгкой перегородкой и имели общую печь. Печь позднее разрушилась, а перегородка вместе с дверью не сохранилась. </p>',
        images:[
          {
            url: require('../assets/images/l93/22/DJI_20260711133225_0040_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/DJI_20260711133239_0041_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/DJI_20260711133244_0042_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8667_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8668_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8669_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8670_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8671_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8672_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8673_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8674_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8675_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8676_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8677_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8679_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/22/IMG_8680_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B2.php'
          },
        ],
      },
	    {
        id: '93-23',
        number: 18,
        safety: 'частичная сохранность',
        plan:require('../assets/images/l93/23/B10_plan.jpg'),
        title: 'Склад-мастерская',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6FFIo" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>За пределами лагерной зоны, недалеко от ворот, располагался склад. Здесь хранился и выдавался необходимый для строительства железной дороги рабочий инструмент: кирки, лопаты, ломы, топоры, пилы, тачки, кувалды и другие приспособления. </p><p>В здании также находилась кузница, где ремонтировали повреждённый инструмент. Рабочий, занимавшийся этой работой, также был зеком. </p><p>В настоящее время сооружение в значительной степени разрушено: только один сохранившийся участок стены не позволяет крыше полностью обрушиться. </p>',
        images:[
          {
            url: require('../assets/images/l93/23/DJI_20260711133043_0034_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/DJI_20260711133013_0032_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/DJI_20260711133038_0033_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/DJI_20260711133117_0035_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8834_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8835_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8836_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8837_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8838_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8839_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8840_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8841_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8842_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8843_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8844_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8845_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8846_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8847_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8848_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/23/IMG_8849_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B10.php'
          },
        ],
      },
	    {
        id: '93-24',
        number: 15,
        safety: 'значительная сохранность',
        title: 'Вахта',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791525915585!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE9vdGZrZXc.!2m2!1d65.69753253164453!2d71.7674920972833!3f121.22055112685749!4f-14.094825022736515!5f0.7820865974627469" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6JWZv" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Это помещение, где находились дежурные охранники, открывавшие ворота, осуществлявшие пропуск в зону и выпуск из неё. </p><p>Кроме того, на вахте проводился индивидуальный обыск («шмон») заключенных, возвратившихся с работы или прибывших этапом. Цель обыска — не допустить пронос в зону запрещенных предметов, в том числе самодельного холодного оружия, алкоголя и т.д. </p><p>«Шмон» не проводился только в тех случаях, когда в лагерь возвращалась бригада заключенных, выполнявшая дневную рабочую норму более, чем на 150 %. При таком перевыполнении нормы один рабочий день заключенным засчитывался за три. </p><p>Формально, в соответствии с существовавшим порядком на вахте имелась и комната, предназначенная для свиданий с приехавшими повидаться близкими. Но ввиду особой удаленности данного лагеря близкие не приезжали, и таких свиданий не было. </p><hr><br><p>При подходе к 93-му лагерю со стороны железнодорожного пути посетитель оказывался перед воротами, рядом с которыми располагался пост охраны. </p><p>Индивидуальный вход и выход осуществлялись через узкий проход (Б1-1), где охрана могла проверить документы и провести личный досмотр. Этот проход сообщался с внутренним помещением здания через застеклённое решётчатое окошко, выходившее в комнату охраны (Б1-2). </p><p>За исключением прохода, все помещения здания (Б1-2 — Б1-6) имели доступ только с внешней стороны лагеря; они использовались охраной и персоналом лагеря. За исключением комнаты охраны, остальные помещения предназначались для сотрудников, ожидавших своей смены. </p><p>Печи, служившие для отопления этих помещений, сегодня разрушены; их остатки лежат на полу комнат. </p><p>Контрольно-пропускной пункт в целом хорошо сохранился до настоящего времени: стены остаются стоять, а крыша всё ещё сохранилась. </p>',
        safety: 'значительная сохранность',
        plan: require('../assets/images/l93/24/plan.jpg'),
        images:[
          {
            url: require('../assets/images/l93/24/DJI_20260711132857_0029_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/DJI_20260711132835_0028_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/DJI_20260711132928_0030_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/DJI_20260711132936_0031_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8682_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8683_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8684_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8685_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8686_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8687_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8688_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8689_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8690_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8691_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8692_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8693_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8694_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8695_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8696_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8697_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8698_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8699_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8700_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8701_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8702_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8703_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8704_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/24/IMG_8705_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B1.php'
          },
        ],
      },
	    {
        id: '93-25',
        number: 8,
        safety: 'частичная сохранность',
        plan:require('../assets/images/l93/25/B8_plan.jpg'),
        title: 'Восточное административное здание',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6NZpV" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>В настоящее время это здание находится в сильно разрушенном состоянии, и доступна только его часть. По своим размерам оно сопоставимо с бараками для заключённых (восточным и западным бараками, расположенными по другую сторону центральной аллеи), однако его внутренняя планировка отличается. </p><p>Северный вход вёл в коридор, из которого можно было попасть в два небольших боковых помещения и в большой зал. </p><p>Из-за плохой сохранности здания невозможно с уверенностью определить его назначение. По мнению Вадима Гриценко, это сооружение выполняло административную функцию и одновременно размещало медицинский пункт. </p><p>Боковые помещения имели окна с металлическими решётками. Были ли они кабинетами, аптекой или использовались для других нужд — неизвестно. В любом случае доступ к ним, вероятно, был ограничен. </p><p>Большой зал в глубине здания мог использоваться для размещения коек медицинского пункта. </p>',
        images:[
          {
            url: require('../assets/images/l93/25/DJI_20260711132335_0023_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/DJI_20260711132354_0024_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/DJI_20260711132421_0025_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/DJI_20260711132434_0026_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/IMG_8709_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/IMG_8710_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/IMG_8711_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/IMG_8712_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/25/IMG_8713_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B8.php'
          },
        ],
      },
	    {
        id: '93-26',
        number: 7,
        safety: 'полная утрата',
        plan:'',
        title: 'Здание',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6RSlV" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>На свободном участке к югу от центральной аллеи среди растительности сохранились остатки неизвестной постройки. </p><p>Прямоугольный фундамент размером примерно 11 метров в длину и 8 метров в ширину состоит из брёвен, уложенных непосредственно на землю, и служит основанием для деревянного перекрытия. С восточной стороны сохранились угловые стойки, хотя они сильно наклонены. </p><p>Назначение этого сооружения остаётся неясным. Его ориентация несколько отличается от расположения других лагерных построек. </p><p>Вероятнее всего, это не остатки здания, разобранного после ликвидации лагеря: с одной стороны, отсутствуют признаки такого демонтажа; с другой — на аэрофотоснимке 1968 года это место уже пустует, тогда как другие здания, полностью исчезнувшие позднее, на снимке всё ещё хорошо различимы. </p><p>Возможно, здесь находился фундамент незавершённого сооружения, строительство которого было прекращено после закрытия лагеря. </p><p>Также не исключено, что это остатки сцены, построенной для проведения торжеств по случаю завершения строительства нескольких мостов в данном районе. На такую возможность указывает свидетельство И. Д. Марманова: </p><p> «Именно эти строители мостов вместе с инженерами за два дня установили в лагере открытую сцену с многочисленными рядами скамеек». </p>',
        images:[
          {
            url: require('../assets/images/l93/26/DJI_20260711132531_0027_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          }
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B13.php'
          },
        ],
      },
	    {
        id: '93-27',
        number: 6,
        safety: 'частичная сохранность',
        plan:require('../assets/images/l93/27/B7.png'),
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791525571389!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE9vcDJwa2dF!2m2!1d65.69711100021088!2d71.76496402006744!3f125.50868090228147!4f3.0244923770073058!5f1.230383048270872" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
        title: 'Западное административное здание',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6VO3m" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>В настоящее время здание полностью разрушено, и попасть внутрь невозможно. Из-за плохой сохранности определить его назначение по сохранившимся остаткам не представляется возможным. </p><p>По мнению Вадима Гриценко, основанному на свидетельстве заключённого Марманова, здание выполняло административную функцию. Здесь, вероятно, велась лагерная документация и разрабатывались планы строительства железной дороги и мостов — работы, которыми занимались геодезисты и инженеры. </p>',
        images:[
          {
            url: require('../assets/images/l93/27/DJI_20260711132146_0019_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/DJI_20260711132205_0020_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/DJI_20260711132226_0021_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/DJI_20260711132235_0022_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8819_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8820_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8821_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8822_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8823_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8824_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8825_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8826_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8827_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/27/IMG_8832_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/B7.php'
          },
        ],
      },
	    {
        id: '93-33',
        number: 17,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Северная вышка',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6vQ8D" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Две вышки наблюдения, расположенные в юго-западном и северо-восточном углах лагеря, позволяли охране контролировать ограждение, «запретную зону», а также внутреннюю территорию лагеря и прилегающую местность. </p><p>С высоты около 4 метров над землёй часовые имели свободный обзор всей линии ограждения и могли направить оружие на заключённого, который проникал в «запретную зону» в попытке побега. </p><p>Конструкция вышек была простой: это была площадка, установленная на четырёх опорах, окружённая четырьмя лёгкими стенками и крышей (ныне не сохранившимися), с доступом по лестнице. </p><p>Можно было бы ожидать наличие вышки в каждом углу лагеря, однако в 93-м лагере их было только две. Вероятно, этого было достаточно для полного контроля территории ограждения. </p><p>Одна из вышек, кроме того, располагалась над дисциплинарным изолятором — одним из наиболее чувствительных участков лагеря. </p>',
        images:[
          {
            url: require('../assets/images/l93/33/DJI_20260711133544_0053_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133527_0051_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133540_0052_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133550_0054_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133558_0055_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133622_0056_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133632_0057_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/DJI_20260711133637_0058_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8654_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8655_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8656_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8657_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8658_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8659_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8660_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8661_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8662_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/33/IMG_8663_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/miradors.php'
          },
        ],
      },
	    {
        id: '93-34',
        number: 1,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Южная вышка',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6zC0F" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Две вышки наблюдения, расположенные в юго-западном и северо-восточном углах лагеря, позволяли охране контролировать ограждение, «запретную зону», а также внутреннюю территорию лагеря и прилегающую местность. </p><p>С высоты около 4 метров над землёй часовые имели свободный обзор всей линии ограждения и могли направить оружие на заключённого, который проникал в «запретную зону» в попытке побега. </p><p>Конструкция вышек была простой: это была площадка, установленная на четырёх опорах, окружённая четырьмя лёгкими стенками и крышей (ныне не сохранившимися), с доступом по лестнице. </p><p>Можно было бы ожидать наличие вышки в каждом углу лагеря, однако в 93-м лагере их было только две. Вероятно, этого было достаточно для полного контроля территории ограждения. </p><p>Одна из вышек, кроме того, располагалась над дисциплинарным изолятором — одним из наиболее чувствительных участков лагеря. </p>',
        images:[
          {
            url: require('../assets/images/l93/34/DJI_20260711131722_0011_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/DJI_20260711131746_0012_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/DJI_20260711131818_0013_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/DJI_20260711131855_0014_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/DJI_20260711131925_0015_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/DJI_20260711131951_0016_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/DJI_20260711132007_0017_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/IMG_8828_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/IMG_8829_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/IMG_8830_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/34/IMG_8831_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/miradors.php'
          },
        ],
      },
	    {
        id: '93-35',
        number: 16,
        safety: 'полная утрата',
        plan:require('../assets/images/l93/35/gate-clean-v4.png'),
        title: 'Ворота в лагерь',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu67O3T" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '<p>Лагерные ворота находятся рядом с вахтой и выходят на центральную аллею. Они состоят из двух широких створок и предназначались для проезда транспорта, а также прохода колонн заключённых. </p><p>Первоначально, как и в других лагерях 501-й стройки, ворота, вероятно, были украшены деревянным изображением солнца. До наших дней оно не сохранилось: остатки досок, из которых оно было изготовлено, лежат среди растительности у основания ворот. </p>',
        images:[],
        comments:[],
        links:[
          {
            source: 'EPFL',
            url: 'https://yamal.ch/source/html/enceinte_portail.php'
          },
        ],
      },
	    {
        id: '93-31',
        number: 32,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Южный мост',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6jGia" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/31/DJI_20260711145842_0237_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145650_0226_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145746_0231_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145758_0232_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145800_0233_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145819_0234_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145824_0235_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145834_0236_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145846_0238_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145855_0239_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145900_0240_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145921_0241_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/DJI_20260711145926_0242_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/IMG_8862_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/IMG_8863_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/IMG_8864_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/31/IMG_8865_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-30',
        number: 31,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Южный семафор',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6jGia" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/30/DJI_20260711145659_0227_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/DJI_20260711145709_0228_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/DJI_20260711145715_0229_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/DJI_20260711145741_0230_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/IMG_8856_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/IMG_8857_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/IMG_8858_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/IMG_8859_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/IMG_8860_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/30/IMG_8861_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-28',
        number: 28,
        safety: 'полная сохранность',
        plan:'',
        title: 'Северный семафор',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu66GNp" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[],
        comments:[],
        links:[],
      },
	    {
        id: '93-29',
        number: 37,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Северный мост',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6f41X" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[],
        comments:[],
        links:[],
      },
	    {
        id: '93-32',
        number: 34,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Мост',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CTu6rIJ6" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/32/DJI_20260711145626_0224_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711145627_0225_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150137_0255_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150140_0256_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150143_0257_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150151_0258_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150153_0259_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150157_0260_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150203_0261_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150206_0262_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150208_0263_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/32/DJI_20260711150212_0264_D_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-37',
        number: 38,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Турник',
        panorama: '<iframe src="https://www.google.com/maps/embed?pb=!4v1791526257733!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRE9fS3VjT3c.!2m2!1d65.69766720964421!2d71.76652225627879!3f335.7725074624774!4f-0.9638248808139167!5f1.2891318105117633" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqZ7U25" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/37/IMG_8772_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/37/IMG_8773_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-38',
        number: 39,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Опора ЛЭП',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqbADpF" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/38/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/38/2.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-39',
        number: 40,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Опора ЛЭП',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqbMYo-" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/39/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/39/2.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-40',
        number: 41,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Опора ЛЭП',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqbUIjk" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/40/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-41',
        number: 42,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Опора ЛЭП',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqbYF-v" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/41/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-42',
        number: 43,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Опора ЛЭП',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqbiYiH" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/42/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-44',
        number: 44,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Опора ЛЭП',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqOUM~x" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/44/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/44/2.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-43',
        number: 45,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Остатки столбов телефонно-телеграфной линии',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqbBNJx" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/43/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/43/2.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/43/3.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-45',
        number: 46,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Фрагмент крыши казармы',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXqW783M" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/45/4_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/1_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/2_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/3_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/5_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/6_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/7_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/8_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/9_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/10_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/45/11_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-46',
        number: 47,
        safety: 'значительная сохранность',
        plan:'',
        title: 'Объект',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXq0mX2I" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/46/3_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/1_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/2_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/4_1000px.jpg'),
            source: 'Прудиус Алекс, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/5_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/6_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/7_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/8_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/9_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
          {
            url: require('../assets/images/l93/46/10_1000px.jpg'),
            source: 'Прудиус Мари, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-47',
        number: 48,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Объект',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXq0qWla" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/47/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
          {
            url: require('../assets/images/l93/47/2.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
	    {
        id: '93-48',
        number: 49,
        safety: 'частичная сохранность',
        plan:'',
        title: 'Фрагмент ограждения',
		    mapUrl: '<iframe src="https://yandex.ru/map-widget/v1/-/CXq0FEl3" width="100%" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe>',
        description: '',
        images:[
          {
            url: require('../assets/images/l93/48/1.jpg'),
            source: 'Ковтунов Николай, 2026 год'
          },
        ],
        comments:[],
        links:[],
      },
    ]
  },
  mutations: {
  },
  actions: {
  },
  modules: {
  }
})
