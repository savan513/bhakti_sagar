import { MediaFile } from './cloudinary';

export interface DevotionalContent {
  id: string;
  title: string;
  slug: string;
  description: string;
  categoryId: string;
  tags: string[];
  publishedAt: string;
  content: string;
  media?: MediaFile[]; // Optional media files (images, audio, video)
  likes?: number;
  dislikes?: number;
  createdAt: string;
  updatedAt: string;
}

export const mockContent: DevotionalContent[] = [
  {
    id: '1',
    title: 'हे गोविन्द हे गोपाल - कृष्ण भजन',
    slug: 'he-govind-he-gopal-krishna-bhajan',
    description: 'भगवान श्री कृष्ण का मधुर भजन जो हृदय में शांति और भक्ति की भावना जगाता है।',
    categoryId: 'bhajan',
    tags: ['कृष्ण', 'गोविन्द', 'गोपाल', 'भक्ति'],
    publishedAt: '2024-01-15',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    content: `
      <div class="devotional-content">
        <p class="text-lg font-medium mb-4">हे गोविन्द हे गोपाल, राधे श्याम राधे श्याम</p>
        
        <div class="verse mb-6">
          <p class="font-medium mb-2">पहला छंद:</p>
          <p class="mb-2">हे गोविन्द हे गोपाल, तेरे बिना हम अधूरे</p>
          <p class="mb-2">तू ही है हमारा प्राण, तू ही है हमारा सहारा</p>
          <p class="mb-2">राधे श्याम राधे श्याम, तेरे नाम की महिमा न्यारी</p>
        </div>

        <div class="verse mb-6">
          <p class="font-medium mb-2">दूसरा छंद:</p>
          <p class="mb-2">वृंदावन के राजा कान्हा, गोकुल के प्यारे</p>
          <p class="mb-2">गोपियों के मन मोहन, यशोदा के लाल दुलारे</p>
          <p class="mb-2">राधे श्याम राधे श्याम, तेरी लीला अपरम्पार</p>
        </div>

        <div class="verse mb-6">
          <p class="font-medium mb-2">तीसरा छंद:</p>
          <p class="mb-2">मुरली की धुन सुनाए, मन को शांति दिलाए</p>
          <p class="mb-2">भक्तों के दुःख हरे, सबके मन में प्रेम जगाए</p>
          <p class="mb-2">राधे श्याम राधे श्याम, तू ही है परम आधार</p>
        </div>

        <p class="text-sm text-gray-600 mt-6">यह भजन श्री कृष्ण की महिमा का गुणगान करता है और भक्तों के हृदय में प्रेम और श्रद्धा की भावना जगाता है।</p>
      </div>
    `
  },
  {
    id: '2',
    title: 'श्री गणेश आरती - जय गणेश देवा',
    slug: 'shri-ganesh-aarti-jai-ganesh-deva',
    description: 'भगवान गणेश की पारंपरिक आरती जो सभी विघ्नों को दूर करती है।',
    categoryId: 'aarti',
    tags: ['गणेश', 'आरती', 'विघ्नहर्ता', 'मंगलकारी'],
    publishedAt: '2024-01-12',
    createdAt: '2024-01-12',
    updatedAt: '2024-01-12',
    content: `
      <div class="devotional-content">
        <p class="text-lg font-medium mb-4">जय गणेश, जय गणेश, जय गणेश देवा</p>
        
        <div class="verse mb-6">
          <p class="mb-2">जय गणेश, जय गणेश, जय गणेश देवा</p>
          <p class="mb-2">माता जाकी पार्वती, पिता महादेवा</p>
          <p class="mb-2">जय गणेश, जय गणेश, जय गणेश देवा</p>
        </div>

        <div class="verse mb-6">
          <p class="mb-2">एकदंत दयावंत, चार भुजाधारी</p>
          <p class="mb-2">माथे सिंदूर सोहे, मूसे की सवारी</p>
          <p class="mb-2">जय गणेश, जय गणेश, जय गणेश देवा</p>
        </div>

        <div class="verse mb-6">
          <p class="mb-2">पान चढ़े फूल चढ़े, और चढ़े मेवा</p>
          <p class="mb-2">लड्डुअन का भोग लगे, संत करें सेवा</p>
          <p class="mb-2">जय गणेश, जय गणेश, जय गणेश देवा</p>
        </div>

        <div class="verse mb-6">
          <p class="mb-2">अंधन को आंख देत, कोढ़िन को काया</p>
          <p class="mb-2">बांझन को पुत्र देत, निर्धन को माया</p>
          <p class="mb-2">जय गणेश, जय गणेश, जय गणेश देवा</p>
        </div>

        <p class="text-sm text-gray-600 mt-6">इस आरती को नियमित रूप से गाने से भगवान गणेश की कृपा प्राप्त होती है और सभी कार्य निर्विघ्न संपन्न होते हैं।</p>
      </div>
    `
  },
  {
    id: '3',
    title: 'हरे कृष्ण महामंत्र',
    slug: 'hare-krishna-mahamantra',
    description: 'कलियुग का सर्वश्रेष्ठ मंत्र जो मन को शुद्ध करता है और आध्यात्मिक उन्नति प्रदान करता है।',
    categoryId: 'mantra',
    tags: ['हरे कृष्ण', 'महामंत्र', 'कलियुग', 'मोक्ष'],
    publishedAt: '2024-01-10',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    content: `
      <div class="devotional-content">
        <p class="text-lg font-medium mb-4 text-center">हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे</p>
        <p class="text-lg font-medium mb-6 text-center">हरे राम हरे राम राम राम हरे हरे</p>
        
        <div class="mb-6">
          <h3 class="font-semibold mb-3">महामंत्र का महत्व:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>यह कलियुग में मोक्ष का सबसे सरल उपाय है</li>
            <li>इसके जप से मन की शुद्धता आती है</li>
            <li>यह हृदय से अज्ञान का नाश करता है</li>
            <li>नियमित जप से आध्यात्मिक शक्ति बढ़ती है</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">जप विधि:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>प्रातःकाल स्नान करके पूर्व या उत्तर दिशा में बैठें</li>
            <li>मंत्र को 108 बार या इसके गुणजों में जपें</li>
            <li>तुलसी की माला का प्रयोग करें</li>
            <li>श्रद्धा और भक्ति के साथ जप करें</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">मंत्र के शब्द अर्थ:</h3>
          <p><strong>हरे:</strong> भगवान की शक्ति राधा जी का संबोधन</p>
          <p><strong>कृष्ण:</strong> सभी आकर्षणों के आकर्षक श्री कृष्ण</p>
          <p><strong>राम:</strong> सर्वोच्च आनंद श्री राम</p>
        </div>

        <p class="text-sm text-gray-600 mt-6">इस महामंत्र का नियमित जप करने से जीवन में शांति, प्रेम और आध्यात्मिक उन्नति प्राप्त होती है।</p>
      </div>
    `
  },
  {
    id: '4',
    title: 'गायत्री मंत्र - ओम भूर्भुवः स्वः',
    slug: 'gayatri-mantra-om-bhur-bhuva-swaha',
    description: 'सबसे पवित्र और शक्तिशाली गायत्री मंत्र जो बुद्धि और ज्ञान प्रदान करता है।',
    categoryId: 'mantra',
    tags: ['गायत्री', 'सावित्री', 'बुद्धि', 'ज्ञान'],
    publishedAt: '2024-01-08',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08',
    content: `
      <div class="devotional-content">
        <p class="text-lg font-medium mb-6 text-center text-sanskrit">
          ॐ भूर्भुवः स्वः<br/>
          तत्सवितुर्वरेण्यं<br/>
          भर्गो देवस्य धीमहि<br/>
          धियो यो नः प्रचोदयात्॥
        </p>
        
        <div class="mb-6">
          <h3 class="font-semibold mb-3">मंत्र का अर्थ:</h3>
          <p class="mb-2"><strong>ॐ भूर्भुवः स्वः:</strong> परम पिता परमेश्वर जो भूलोक, भुवर्लोक और स्वर्गलोक में व्याप्त है</p>
          <p class="mb-2"><strong>तत्सवितुर्वरेण्यं:</strong> उस सूर्य देव के समान तेजस्वी और वरणीय</p>
          <p class="mb-2"><strong>भर्गो देवस्य धीमहि:</strong> उस देव के तेज का हम ध्यान करते हैं</p>
          <p class="mb-2"><strong>धियो यो नः प्रचोदयात्:</strong> जो हमारी बुद्धि को सन्मार्ग में प्रेरणा दे</p>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">जप का समय और नियम:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>प्रातःकाल, दोपहर और सायंकाल तीनों समय जप करें</li>
            <li>सूर्योदय और सूर्यास्त के समय विशेष रूप से जप करें</li>
            <li>एक आसन पर बैठकर पूर्व या उत्तर दिशा की ओर मुंह करके जप करें</li>
            <li>कम से कम 108 बार मंत्र का जप करें</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">गायत्री मंत्र के लाभ:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>बुद्धि और ज्ञान की वृद्धि होती है</li>
            <li>मन में शांति और स्थिरता आती है</li>
            <li>नकारात्मक विचारों का नाश होता है</li>
            <li>आध्यात्मिक शक्ति का विकास होता है</li>
            <li>जीवन में सकारात्मक ऊर्जा का संचार होता है</li>
          </ul>
        </div>

        <p class="text-sm text-gray-600 mt-6">गायत्री मंत्र को वेदमाता कहा गया है। यह मंत्र सभी वर्ण और आश्रम के लोगों के लिए कल्याणकारी है।</p>
      </div>
    `
  },
  {
    id: '5',
    title: 'शिव तांडव स्तोत्र - जटाटवी गलज्जल',
    slug: 'shiva-tandava-stotram-jatatavi-galajjala',
    description: 'रावण द्वारा रचित शिव तांडव स्तोत्र जो भगवान शिव की महिमा का वर्णन करता है।',
    categoryId: 'shloka',
    tags: ['शिव', 'तांडव', 'रावण', 'स्तोत्र'],
    publishedAt: '2024-01-05',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-05',
    content: `
      <div class="devotional-content">
        <p class="text-lg font-medium mb-6 text-center">श्री शिव तांडव स्तोत्र</p>
        
        <div class="verse mb-6">
          <p class="font-medium mb-2 text-sanskrit">जटाटवी गलज्जल प्रवाह पावितस्थले</p>
          <p class="font-medium mb-2 text-sanskrit">गलेऽवलम्ब्य लम्बितां भुजंगतुंगमालिकाम्</p>
          <p class="font-medium mb-2 text-sanskrit">डमड्डमड्डमड्डमन्निनाद वड्डमर्वयं</p>
          <p class="font-medium mb-4 text-sanskrit">चकार चण्डताण्डवं तनोतु नः शिवः शिवम्॥१॥</p>
        </div>

        <div class="verse mb-6">
          <p class="font-medium mb-2 text-sanskrit">जटाकटाह संभ्रम भ्रमन्निलिम्पनिर्झरी</p>
          <p class="font-medium mb-2 text-sanskrit">विलोलवीचिवल्लरी विराजमानमूर्धनि</p>
          <p class="font-medium mb-2 text-sanskrit">धगद्धगद्धगज्ज्वलल्ललाट पट्टपावके</p>
          <p class="font-medium mb-4 text-sanskrit">किशोरचन्द्रशेखरे रतिः प्रतिक्षणं मम॥२॥</p>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">स्तोत्र का महत्व:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>यह स्तोत्र दशानन रावण द्वारा रचा गया है</li>
            <li>भगवान शिव के तांडव नृत्य का सुंदर वर्णन है</li>
            <li>इसके पाठ से भगवान शिव प्रसन्न होते हैं</li>
            <li>सभी प्रकार के कष्टों से मुक्ति मिलती है</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">पाठ विधि:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>सोमवार के दिन विशेष रूप से पाठ करें</li>
            <li>शिवलिंग के सामने बैठकर पाठ करें</li>
            <li>बेल पत्र और धतूरा अर्पित करें</li>
            <li>श्रद्धा और भक्ति के साथ पाठ करें</li>
          </ul>
        </div>

        <div class="mb-6">
          <h3 class="font-semibold mb-3">लाभ:</h3>
          <ul class="list-disc list-inside space-y-2">
            <li>मन की शांति और स्थिरता</li>
            <li>शत्रुओं पर विजय</li>
            <li>आध्यात्मिक शक्ति की वृद्धि</li>
            <li>भगवान शिव की विशेष कृपा</li>
          </ul>
        </div>

        <p class="text-sm text-gray-600 mt-6">यह स्तोत्र भगवान शिव की महिमा का अद्भुत वर्णन करता है और भक्तों के हृदय में भक्ति भाव जगाता है।</p>
      </div>
    `
  }
];

// Get all content with latest first
export function getAllContent(): DevotionalContent[] {
  // Check if we're in a browser environment and admin data is available
  if (typeof window !== 'undefined') {
    try {
      const savedContent = localStorage.getItem('admin_content_store');
      if (savedContent) {
        const adminContent = JSON.parse(savedContent);
        if (Array.isArray(adminContent) && adminContent.length > 0) {
          return [...adminContent].sort((a, b) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
        }
      }
    } catch (error) {
      console.warn('Error loading admin content:', error);
    }
  }

  // Fall back to mock data
  return [...mockContent].sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

// Get content by slug
export function getContentBySlug(slug: string): DevotionalContent | null {
  // Check if we're in a browser environment and admin data is available
  if (typeof window !== 'undefined') {
    try {
      const savedContent = localStorage.getItem('admin_content_store');
      if (savedContent) {
        const adminContent = JSON.parse(savedContent);
        if (Array.isArray(adminContent)) {
          const content = adminContent.find(item => item.slug === slug);
          if (content) return content;
        }
      }
    } catch (error) {
      console.warn('Error loading admin content:', error);
    }
  }

  // Fall back to mock data
  return mockContent.find(content => content.slug === slug) || null;
}

// Get content by category
export function getContentByCategory(categoryId: DevotionalContent['categoryId']): DevotionalContent[] {
  return getAllContent().filter(content => content.categoryId === categoryId);
}

// Get recent content (last 5)
export function getRecentContent(limit: number = 5): DevotionalContent[] {
  return getAllContent().slice(0, limit);
} 