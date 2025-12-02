const blogs = [
  {
    id: 1,
    title: "React Nedir ve Neden Kullanmalıyız?",
    summary: "React, Facebook tarafından geliştirilen popüler bir JavaScript kütüphanesidir. Component-based yapısı ile modern web uygulamaları geliştirmek için idealdir.",
    content: `React, kullanıcı arayüzleri oluşturmak için kullanılan açık kaynaklı bir JavaScript kütüphanesidir. Facebook tarafından 2013 yılında geliştirilmiştir.

React'in Avantajları:
- Component-Based Architecture: Yeniden kullanılabilir componentler ile kod tekrarını önler.
- Virtual DOM: Performansı artırır, sadece değişen kısımları günceller.
- Unidirectional Data Flow: Veri akışını takip etmeyi kolaylaştırır.
- Büyük Topluluk: Geniş bir geliştirici topluluğu ve zengin ekosistem.
- React Native: Aynı bilgi ile mobil uygulama geliştirebilirsiniz.

React öğrenmek, modern web geliştirme kariyeriniz için harika bir yatırımdır!`,
    author: "Ahmet Yılmaz",
    date: "2024-01-15",
    image: "https://picsum.photos/seed/react/800/400",
    category: "React Temelleri"
  },
  {
    id: 2,
    title: "JSX ve Components Yapısı",
    summary: "JSX, JavaScript içinde HTML benzeri kod yazmamızı sağlar. Components ise React'in temel yapı taşlarıdır.",
    content: `JSX (JavaScript XML), React'te kullanıcı arayüzünü tanımlamak için kullanılan bir sözdizimi uzantısıdır.

JSX Özellikleri:
- HTML benzeri sözdizimi ile JavaScript'i birleştirir
- Babel tarafından React.createElement() çağrılarına dönüştürülür
- className, htmlFor gibi bazı attribute isimleri farklıdır
- JavaScript ifadeleri {} içinde yazılır

Component Türleri:
1. Functional Components: Fonksiyon olarak tanımlanan componentler
2. Class Components: ES6 class yapısıyla tanımlanan componentler (artık daha az kullanılıyor)

Modern React'te Functional Components ve Hooks tercih edilir.`,
    author: "Elif Demir",
    date: "2024-01-18",
    image: "https://picsum.photos/seed/jsx/800/400",
    category: "React Temelleri"
  },
  {
    id: 3,
    title: "Props ve State Yönetimi",
    summary: "Props ve State, React'te veri yönetiminin temel kavramlarıdır. Props dışarıdan gelen verileri, State ise component'in iç durumunu temsil eder.",
    content: `React'te veri yönetimi için iki temel kavram vardır: Props ve State.

PROPS (Properties):
- Parent'tan child'a veri aktarmak için kullanılır
- Read-only'dir, değiştirilemez
- Fonksiyon parametresi gibi düşünebilirsiniz

STATE:
- Component'in kendi iç durumunu tutar
- useState Hook'u ile yönetilir
- Değiştiğinde component yeniden render olur

Örnek useState kullanımı:
const [count, setCount] = useState(0);

State'i güncellerken her zaman setter fonksiyonunu kullanın, doğrudan değiştirmeyin!`,
    author: "Mehmet Kaya",
    date: "2024-01-22",
    image: "https://picsum.photos/seed/state/800/400",
    category: "State Management"
  },
  {
    id: 4,
    title: "useEffect ve Component Lifecycle",
    summary: "useEffect Hook'u, side effect'leri yönetmek için kullanılır. API çağrıları, event listener'lar ve cleanup işlemleri için idealdir.",
    content: `useEffect, functional component'lerde side effect'leri yönetmek için kullanılan bir Hook'tur.

useEffect Kullanım Alanları:
- API'den veri çekme (fetch/axios)
- Event listener ekleme/kaldırma
- Timer'lar (setTimeout, setInterval)
- DOM manipülasyonu
- Subscription'lar

Dependency Array:
- useEffect(() => {}, []) - Sadece mount'ta çalışır
- useEffect(() => {}, [value]) - value değiştiğinde çalışır
- useEffect(() => {}) - Her render'da çalışır (dikkatli kullanın!)

Cleanup Function:
useEffect(() => {
  // setup code
  return () => {
    // cleanup code - unmount'ta çalışır
  };
}, []);`,
    author: "Zeynep Aksoy",
    date: "2024-01-25",
    image: "https://picsum.photos/seed/useeffect/800/400",
    category: "React Hooks"
  },
  {
    id: 5,
    title: "React Router ile Navigasyon",
    summary: "React Router, Single Page Application'larda sayfa yönlendirmesi yapmamızı sağlar. v6 ile birçok yenilik geldi.",
    content: `React Router, React uygulamalarında client-side routing sağlayan bir kütüphanedir.

Temel Componentler:
- BrowserRouter: Router'ı sarmalayan wrapper component
- Routes: Route'ları gruplamak için kullanılır
- Route: path ve element tanımlar
- Link/NavLink: Sayfa yenilemeden navigasyon
- Outlet: Nested route'lar için placeholder

React Router v6 Yenilikleri:
- element prop'u (component yerine)
- useNavigate (useHistory yerine)
- Relative routes desteği
- Daha basit nested routing

NavLink vs Link:
NavLink aktif sayfayı stillemek için isActive özelliği sunar.`,
    author: "Can Öztürk",
    date: "2024-02-01",
    image: "https://picsum.photos/seed/router/800/400",
    category: "React Router"
  },
  {
    id: 6,
    title: "Dynamic Routing ve useParams",
    summary: "Dynamic routing ile URL parametrelerini yakalayabilir, useParams Hook'u ile bu parametrelere erişebilirsiniz.",
    content: `Dynamic routing, URL'deki değişken kısımları yakalamak için kullanılır.

Route Tanımlama:
<Route path="/blog/:id" element={<BlogDetail />} />

Burada :id bir parametre placeholder'ıdır.

useParams Kullanımı:
import { useParams } from 'react-router-dom';

function BlogDetail() {
  const { id } = useParams();
  // id değişkenini kullanarak ilgili blog'u bulabilirsiniz
}

Birden Fazla Parametre:
<Route path="/category/:categoryId/post/:postId" element={<Post />} />

const { categoryId, postId } = useParams();

useParams ile gelen değerler her zaman string'dir, gerekirse parseInt() ile number'a çevirin.`,
    author: "Selin Yıldız",
    date: "2024-02-05",
    image: "https://picsum.photos/seed/params/800/400",
    category: "React Router"
  }
];

export default blogs;
