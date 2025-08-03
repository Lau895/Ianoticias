import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Search, Calendar, User, ArrowRight, Brain, Newspaper, Zap, Globe } from 'lucide-react'
import './App.css'

// Importar imagens
import aiImage1 from './assets/RKUZrp6nKAZO.jpg'
import aiImage2 from './assets/IP0SPUAixLcg.jpeg'
import aiImage3 from './assets/uQqrmFot57id.jpg'
import aiImage4 from './assets/guYPZI5OciFO.jpg'
import aiImage5 from './assets/kv4FElElSixn.jpg'
import aiImage6 from './assets/iSCGcphf4F9P.webp'
import aiImage7 from './assets/ybC0u3r9be0h.jpg'

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  const blogPosts = [
    {
      id: 1,
      title: "O Futuro da Inteligência Artificial na Sociedade",
      excerpt: "Exploramos como a IA está transformando diversos setores e o que podemos esperar para o futuro próximo.",
      image: aiImage5,
      category: "Futuro",
      date: "2025-01-15",
      author: "Ana Silva",
      readTime: "5 min"
    },
    {
      id: 2,
      title: "IA e Fake News: Como Combater a Desinformação",
      excerpt: "Análise sobre o papel da inteligência artificial no combate às notícias falsas e na verificação de factos.",
      image: aiImage2,
      category: "Sociedade",
      date: "2025-01-12",
      author: "João Santos",
      readTime: "7 min"
    },
    {
      id: 3,
      title: "Quem Controlará a IA: Sociedade, Governo ou Indústria?",
      excerpt: "Debate sobre a governança da inteligência artificial e os desafios regulamentares que enfrentamos.",
      image: aiImage3,
      category: "Política",
      date: "2025-01-10",
      author: "Maria Costa",
      readTime: "6 min"
    },
    {
      id: 4,
      title: "Educação e IA: Preparando a Próxima Geração",
      excerpt: "Como a educação sobre IA é fundamental para preparar os consumidores e profissionais do futuro.",
      image: aiImage4,
      category: "Educação",
      date: "2025-01-08",
      author: "Pedro Oliveira",
      readTime: "4 min"
    },
    {
      id: 5,
      title: "A Evolução da Inteligência Artificial: Passado e Presente",
      excerpt: "Uma jornada através da história da IA, desde os primeiros conceitos até as aplicações modernas.",
      image: aiImage7,
      category: "História",
      date: "2025-01-05",
      author: "Carla Ferreira",
      readTime: "8 min"
    },
    {
      id: 6,
      title: "IA Generativa: Transformando a Criatividade Digital",
      excerpt: "Como as ferramentas de IA estão revolucionando a criação de conteúdo e a expressão artística.",
      image: aiImage6,
      category: "Tecnologia",
      date: "2025-01-03",
      author: "Ricardo Mendes",
      readTime: "5 min"
    }
  ]

  const categories = ["Todos", "Futuro", "Sociedade", "Política", "Educação", "História", "Tecnologia"]
  const [selectedCategory, setSelectedCategory] = useState("Todos")

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "Todos" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  IA & Notícias
                </h1>
                <p className="text-sm text-gray-600">Inteligência Artificial em Foco</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Início</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Artigos</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Categorias</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Sobre</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Contacto</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              O Futuro da IA Começa Aqui
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Descubra as últimas tendências, notícias e análises sobre inteligência artificial. 
              Mantenha-se informado sobre como a IA está a transformar o nosso mundo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3">
                <Newspaper className="mr-2 h-5 w-5" />
                Explorar Artigos
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-3">
                <Globe className="mr-2 h-5 w-5" />
                Últimas Notícias
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Pesquisar artigos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 py-3"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`cursor-pointer px-4 py-2 transition-all ${
                    selectedCategory === category 
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" 
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString('pt-PT')}
                      </div>
                    </div>
                    <span className="text-blue-600 font-medium">{post.readTime}</span>
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white transition-all">
                    Ler Mais
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center">
          <div className="max-w-2xl mx-auto text-white">
            <Zap className="h-12 w-12 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">Mantenha-se Atualizado</h3>
            <p className="text-xl mb-8 opacity-90">
              Receba as últimas notícias sobre IA diretamente no seu email. 
              Sem spam, apenas conteúdo de qualidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="O seu email"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
              />
              <Button variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Subscrever
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">IA & Notícias</span>
              </div>
              <p className="text-gray-400">
                O seu destino para as últimas notícias e análises sobre inteligência artificial.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorias</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Futuro</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sociedade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tecnologia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Educação</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Úteis</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@iaenoticias.pt</li>
                <li>+351 123 456 789</li>
                <li>Lisboa, Portugal</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 IA & Notícias. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

