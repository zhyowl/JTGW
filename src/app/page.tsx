'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Building2, Newspaper, Wine, Users, Phone, MapPin, Mail, Menu, X, ArrowLeft, Award, BarChart3, TrendingUp, Briefcase, Globe, ShoppingCart } from 'lucide-react'

// 集团详情页面组件
function AboutDetailPage({ backToHome }: { backToHome: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={backToHome}
              className="text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回首页
            </Button>
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="font-bold">天高投资（控股）集团</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 顶部图片 */}
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
          <img
            src="/company-hero.png"
            alt="天高投资集团"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="container mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                天高投资（控股）集团
              </h1>
              <p className="text-xl text-white/90">
                专业投资控股集团 · 多元产业布局
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          {/* 集团介绍 */}
          <section className="mb-16">
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl flex items-center gap-3">
                  <Building2 className="h-8 w-8 text-primary" />
                  集团介绍
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  四川天高投资（控股）集团公司由（1993年成立的）四川高阳发展总公司于2010年改制成立。
                </p>
                <p className="leading-relaxed">
                  公司依托白酒产业为主多元发展，涉足：产业投资、白酒 OEM生产及流通、酒类大宗交易（交易中心）、信息技术（大数据应用和软件开发）、广告传媒等多项业务。
                </p>
                <p className="leading-relaxed">
                  公司秉承"达人达己"的企业文化，逐渐发展成为综合性集团化企业。
                </p>
                <p className="leading-relaxed">
                  为了聚焦白酒产业，公司2021年起逐步对投资组建的湖南中智国际酒类交易中心、四川泰康复兴医疗器械有限公司等进行了注销或重组。
                </p>
                <div className="bg-primary/5 rounded-lg p-6 mt-6">
                  <p className="font-semibold text-foreground mb-4">公司分设三个板块：</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      酒类运营板块
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      行业投资板块
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      综合投资板块
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 酒类运营板块 */}
          <section className="mb-16">
            <Card>
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <ShoppingCart className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">酒类运营板块</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="mt-6 space-y-4 text-muted-foreground">
                <p className="font-semibold text-foreground">四川万达供应链管理股份有限公司是集团酒业运营的平台公司。</p>
                <p>公司始终坚持品牌化运营、注重有质量的发展方向，致力于中高端白酒市场的深耕。</p>
                <p>涉足白酒行业18年，以五粮液及系列品牌为主营产品。</p>
                <p>近年参与贵州茅台、四川全兴等的产品开发，并获得多个名酒企业自营、总经销产品在全国及区域的销售授权。</p>
                <p>公司采取管理和业务职能分设的模式，以系统运营为纽带，在部门公司化的基础上形成完整的业务闭环：</p>
                <p className="font-semibold text-foreground">业务模块</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <li className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    KA/分销
                  </li>
                  <li className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    区域直营
                  </li>
                  <li className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    创新零售
                  </li>
                  <li className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    电子商务
                  </li>
                </ul>
                <p>现有员工近200人。</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                  <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
                    <CardContent className="pt-6 text-center">
                      <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-3xl font-bold text-primary">10亿+</div>
                      <div className="text-sm text-muted-foreground">2020年销售额</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
                    <CardContent className="pt-6 text-center">
                      <BarChart3 className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-3xl font-bold text-primary">15亿</div>
                      <div className="text-sm text-muted-foreground">市场规模</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
                    <CardContent className="pt-6 text-center">
                      <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-3xl font-bold text-primary">2000万</div>
                      <div className="text-sm text-muted-foreground">税收触达</div>
                    </CardContent>
                  </Card>
                </div>
                
                <p>我们把与有实力的同行开展资源整合、与有资源的企业建立异业联盟作为公司发展战略、公司将通过合资合作的方式拓展有质量的销售体系。</p>
              </CardContent>
            </Card>
          </section>

          {/* 行业投资板块 */}
          <section className="mb-16">
            <Card>
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">行业投资板块</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="mt-6 space-y-6 text-muted-foreground">
                <div className="p-6 bg-muted/50 rounded-lg">
                  <p className="leading-relaxed mb-4">
                    四川中国白酒金三角品牌运营股份有限公司由中国白酒金三角协会主导并与五粮液股份公司、泸州老窖酒业和剑南春酒业公司共同发起成立，四川发展集团等参与投资，是以打造中国白酒金三角区域品牌，推动我省白酒产业资源整合和产业发展为己任的国有控股平台公司。
                  </p>
                  <p className="leading-relaxed">
                    四川天高投资有限公司从产业发展角度着力探索自有品牌打造及原酒生产资源的整合，于2021年12月与四川发展集团共同完成白酒金三角品牌公司的增资扩股，成为第二大股东。
                  </p>
                </div>
                
                <Separator className="my-6" />
                
                <div className="p-6 bg-muted/50 rounded-lg">
                  <p className="leading-relaxed">
                    四川天高投资有限公司于2014年参与北京糖业烟酒集团有限公司混改，成为北京糖业烟酒集团京酒销售有限公司第二大股东，经北京首农集团批准，参股公司目前已启动A股主板IPO流程。
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 综合投资板块 */}
          <section className="mb-16">
            <Card>
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <Globe className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">综合投资板块</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="mt-6 space-y-6 text-muted-foreground">
                <p>公司投资控股的四川高阳广告传播有限责任公司（成立近30年）2000年即成为五粮液公司全国招标指定全案广告服务公司之后，又为贵州茅台股份公司、剑南春酒业等一线名企提供包装设计，产品推广、市场营销方面服务。</p>
                
                <p>已经投资组建的四川天高网络科技有限公司、四川铭丰包装有限公司等公司，均能够在聚焦服务主业的基础上拓展白酒以外的业务，对提升集团酒类企业管理水平以及提供业务支持予以有力的保障，并取得良好的经济效益</p>
                
                <div className="bg-primary/5 rounded-lg p-6 my-6">
                  <p className="font-semibold text-foreground mb-4">近期发展</p>
                  <p>近期，我们还积极与具有渠道属性的行业百强企业打造异业联盟，合资建立面向C端消费者的供应链和渠道公司。</p>
                </div>
                
                <div className="p-6 bg-muted/50 rounded-lg">
                  <div className="flex items-start gap-3 mb-3">
                    <Globe className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-2">四川戎威供应链管理有限公司</p>
                      <p className="text-sm">是天高投资旗下子公司，主营食品类产品的进出口业务。目前已与美国，加拿大，澳大利亚，英国等多个国家的零售商和代理商有业务往来。</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-muted/50 border-t">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>天高投资（控股）集团 版权所有</p>
            <p className="mt-2">Copyright © {new Date().getFullYear()} tiangaogroup.net</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// 新闻详情页面组件
function NewsDetailPage({ news, backToHome }: { news: any, backToHome: () => void }) {
  // 根据新闻标题判断显示不同的内容
  const isAwardNews = news.title.includes('【喜讯】')
  const imageSrc = isAwardNews ? '/news-award.png' : '/news-detail.png'

  // 根据新闻类型获取不同的内容
  const getNewsContent = () => {
    if (isAwardNews) {
      // 【喜讯】集团下属-四川万达供应链再度荣获殊荣
      return {
        sections: [
          {
            title: '获奖概况',
            content: [
              '四川万达供应链管理股份有限公司凭借卓越的运营能力和优质的服务质量，再次荣获行业殊荣，体现了公司在白酒供应链领域的领先地位和综合实力。',
              '此次获奖是对四川万达供应链多年来坚持品牌化运营、深耕中高端白酒市场战略的充分肯定，也是集团整体业务布局和协同发展成效的有力证明。'
            ]
          },
          {
            title: '业务成就',
            content: [
              '公司涉足白酒行业18年，以五粮液及系列品牌为主营产品，近年参与贵州茅台、四川全兴等的产品开发，并获得多个名酒企业自营、总经销产品在全国及区域的销售授权。',
              '公司采取管理和业务职能分设的模式，以系统运营为纽带，在部门公司化的基础上形成完整的业务闭环。设KA/分销/区域直营/创新零售/电子商务多个业务模块，现有员工近200人。'
            ]
          },
          {
            title: '经营业绩',
            content: [
              '2020年和2021年，公司酒类销售额分别逾10亿并形成近15亿的市场规模，税收触达2,000万，展现了强劲的增长势头和良好的经营效益。',
              '公司通过持续的流程优化和效率提升，在激烈的市场竞争中保持领先优势，为客户创造更大价值的同时，也为地方经济发展做出了积极贡献。'
            ]
          },
          {
            title: '未来展望',
            content: [
              '展望未来，四川万达供应链将继续秉持"达人达己"的企业文化，坚持品牌化运营和高质量发展方向，致力于成为白酒行业领先的供应链管理企业。',
              '公司将进一步整合行业资源，拓展销售渠道，深化与名酒企业的合作，推动白酒产业的数字化转型和创新发展。'
            ]
          }
        ]
      }
    } else {
      // 酒茶为媒︱赋能托底帮扶，履职产业振兴
      return {
        sections: [
          {
            title: '项目背景',
            content: [
              '天高投资（控股）集团积极响应国家乡村振兴战略号召，以酒茶产品为媒介，充分发挥自身在白酒产业和农产品流通领域的资源优势，深入参与托底帮扶工作，助力产业振兴和地方经济发展。'
            ]
          },
          {
            title: '帮扶举措',
            content: [
              '集团通过整合优质酒茶产品资源，建立稳定的产销对接渠道，帮助帮扶地区解决农产品销售难题，提升农产品的附加值和市场竞争力。',
              '在产业发展方面，集团积极引入现代化生产技术和管理经验，推动当地传统产业转型升级，培育新的经济增长点，为当地群众创造更多就业机会。'
            ]
          },
          {
            title: '履职责献',
            content: [
              '作为一家具有社会责任感的企业，天高投资（控股）集团始终不忘回馈社会，在自身发展的同时，积极履行社会责任，投身公益事业。',
              '集团充分发挥政协委员的履职作用，深入基层调研，了解群众需求，积极建言献策，为推动地方经济社会发展贡献力量。通过实际行动践行企业公民的社会责任，树立良好的企业形象。'
            ]
          },
          {
            title: '未来展望',
            content: [
              '展望未来，天高投资（控股）集团将继续深化产业帮扶工作，不断扩大帮扶范围和力度，探索更多元化的帮扶模式。',
              '集团将坚持"达人达己"的企业文化，在实现企业发展的同时，积极履行社会责任，为推动乡村振兴和共同富裕贡献更大力量。'
            ]
          }
        ]
      }
    }
  }

  const newsContent = getNewsContent()

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={backToHome}
              className="text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回首页
            </Button>
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="font-bold">天高投资（控股）集团</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 顶部图片 */}
        <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
          <img
            src={imageSrc}
            alt="新闻详情"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="container mx-auto">
              <Badge variant="secondary" className="mb-3">
                {news.date}
              </Badge>
              <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
                {news.title}
              </h1>
            </div>
          </div>
        </div>

        {/* 新闻内容 */}
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {newsContent.sections.map((section, index) => (
                <div key={index} className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    {section.content.map((paragraph, pIndex) => (
                      <p key={pIndex} className="leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 返回按钮 */}
          <div className="mt-12 pt-8 border-t">
            <Button
              onClick={backToHome}
              className="bg-primary hover:bg-primary/90"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回首页
            </Button>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-muted/50 border-t">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>天高投资（控股）集团 版权所有</p>
            <p className="mt-2">Copyright © {new Date().getFullYear()} tiangaogroup.net</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// 首页组件
function HomePage({
  activeSection,
  scrollToSection,
  showAboutDetailPage,
  showNewsDetailPage,
  mobileMenuOpen,
  setMobileMenuOpen
}: {
  activeSection: string
  scrollToSection: (id: string) => void
  showAboutDetailPage: () => void
  showNewsDetailPage: (news: any) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}) {
  const newsItems = [
    {
      title: '酒茶为媒︱赋能托底帮扶，履职产业振兴',
      date: '2024-04-20',
      description: '集团通过酒茶产品助力产业振兴，推动地方经济发展'
    },
    {
      title: '【喜讯】集团下属-四川万达供应链再度荣获殊荣',
      date: '2023-12-19',
      description: '四川万达供应链凭借卓越表现再次获得行业认可'
    },
    {
      title: '集团动态 | 委员履职花絮',
      date: '2023-12-08',
      description: '记录集团委员履职期间的精彩瞬间'
    },
    {
      title: '集团简讯：协会赋能产业发展，川酒共享...',
      date: '2023-10-25',
      description: '协会赋能产业发展，推动川酒品牌共享发展'
    }
  ]

  const products = [
    { name: '五粮精酿-珍酿', category: '白酒' },
    { name: '五粮精酿-拉丝金', category: '白酒' },
    { name: '五粮精酿-天禄献瑞', category: '白酒' },
    { name: '五粮精酿-龙兴凤举', category: '白酒' },
    { name: '五粮精酿-纯酿', category: '白酒' },
    { name: '五粮液-礼鉴藏品-鎏金版', category: '高端白酒' },
    { name: '五粮液-礼鉴藏品-纪念版', category: '高端白酒' }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-lg font-bold text-foreground">天高投资（控股）集团</h1>
                <p className="text-xs text-muted-foreground">专业投资控股集团</p>
              </div>
            </div>

            {/* 桌面端导航 */}
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection('home')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'home' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                首页
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'about' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                集团简介
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'products' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                酒类产品集锦
              </button>
              <button
                onClick={() => scrollToSection('news')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'news' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                资讯中心
              </button>
              <Button 
                variant="default" 
                onClick={() => scrollToSection('contact')}
                className="ml-4 bg-primary hover:bg-primary/90"
              >
                联系我们
              </Button>
            </nav>

            {/* 移动端菜单按钮 */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* 移动端菜单 */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left text-sm font-medium hover:text-primary"
              >
                首页
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left text-sm font-medium hover:text-primary"
              >
                集团简介
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className="block w-full text-left text-sm font-medium hover:text-primary"
              >
                酒类产品集锦
              </button>
              <button
                onClick={() => scrollToSection('news')}
                className="block w-full text-left text-sm font-medium hover:text-primary"
              >
                资讯中心
              </button>
              <Button
                variant="default"
                onClick={() => scrollToSection('contact')}
                className="w-full bg-primary hover:bg-primary/90"
              >
                联系我们
              </Button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 滚动图片栏 */}
        <section className="py-4 md:py-6 bg-background border-b">
          <div className="container mx-auto px-4 md:px-6">
            <Carousel
              opts={{
                align: "start",
                loop: true,
                autoplay: true,
                delay: 3000,
              }}
              className="w-full"
            >
              <CarouselContent>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src="/showcase-1.png"
                          alt="企业展示"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src="/showcase-2.png"
                          alt="产品展示"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src="/showcase-3.png"
                          alt="团队展示"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src="/company-hero.png"
                          alt="公司大楼"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </div>
        </section>

        {/* 英雄区域 */}
        <section id="home" className="relative bg-gradient-to-br from-primary/10 via-background to-primary/5 py-12 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4 text-sm">
                自1993年成立
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                天高投资<span className="text-primary">（控股）集团</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                涉足多元产业的现代企业，致力于为客户提供卓越的投资服务与优质产品
              </p>
            </div>
          </div>
        </section>

        {/* 集团介绍 */}
        <section id="about" className="py-10 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="h-8 w-8 text-primary" />
                <h3 className="text-3xl font-bold text-foreground">集团介绍</h3>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg">
                  四川天高投资（控股）公司前身为四川高阳发展总公司（1993年成立），于2010年完成改制并逐步发展成为涉足多元产业的现代企业。
                </p>
                <p>
                  公司位于四川成都，在香港、北京、上海、湖南等多地设有分支机构，业务范围覆盖全国各地，并与多家知名企业建立了长期稳定的战略合作伙伴关系。
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-background rounded-lg p-4">
                    <div className="text-3xl font-bold text-primary">31+</div>
                    <div className="text-sm text-muted-foreground">年发展历程</div>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <div className="text-3xl font-bold text-primary">多</div>
                    <div className="text-sm text-muted-foreground">分支机构</div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <Button
                    onClick={showAboutDetailPage}
                    className="bg-primary hover:bg-primary/90"
                  >
                    了解更多
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => scrollToSection('contact')}
                  >
                    联系我们
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 新闻资讯 */}
        <section id="news" className="py-10 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Newspaper className="h-8 w-8 text-primary" />
                <h3 className="text-3xl font-bold text-foreground">新闻资讯</h3>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                关注集团最新动态，了解行业发展资讯
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {newsItems.map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{item.date}</Badge>
                    </div>
                    <CardTitle className="text-xl hover:text-primary transition-colors cursor-pointer">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary/80"
                      onClick={() => showNewsDetailPage(item)}
                    >
                      阅读更多 →
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 酒类产品集锦 */}
        <section id="products" className="py-10 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Wine className="h-8 w-8 text-primary" />
                <h3 className="text-3xl font-bold text-foreground">酒类产品集锦</h3>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                精选优质酒类产品，传承中华酒文化
              </p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow group">
                  <CardHeader className="pb-4">
                    <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg mb-4 flex items-center justify-center group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                      <Wine className="h-16 w-16 text-primary/50" />
                    </div>
                    <Badge variant="secondary" className="w-fit mb-2">
                      {product.category}
                    </Badge>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {product.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      优质原料酿造，传统工艺传承
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 联系我们 */}
        <section id="contact" className="py-10 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Phone className="h-8 w-8 text-primary" />
                  <h3 className="text-3xl font-bold text-foreground">联系我们</h3>
                </div>
                <p className="text-muted-foreground">
                  期待与您的合作
                </p>
              </div>
              <Card>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <Phone className="h-5 w-5 text-primary mt-1" />
                        <div>
                          <h4 className="font-semibold mb-1">电话</h4>
                          <p className="text-muted-foreground">400-028-0819</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <MapPin className="h-5 w-5 text-primary mt-1" />
                        <div>
                          <h4 className="font-semibold mb-1">地址</h4>
                          <p className="text-muted-foreground">
                            四川省成都市神仙树南路8号中海名城商业街附1号
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <Mail className="h-5 w-5 text-primary mt-1" />
                        <div>
                          <h4 className="font-semibold mb-1">传真</h4>
                          <p className="text-muted-foreground">028-85105029</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Building2 className="h-5 w-5 text-primary mt-1" />
                        <div>
                          <h4 className="font-semibold mb-1">分支机构</h4>
                          <p className="text-muted-foreground">
                            香港、北京、上海、湖南等多地
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-background border-t">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">天高投资（控股）集团</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                四川天高投资（控股）公司前身为四川高阳发展总公司（1993年成立），于2010年完成改制并逐步发展成为涉足多元产业的现代企业。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => scrollToSection('home')} className="text-muted-foreground hover:text-primary transition-colors">
                    首页
                  </button>
                </li>
                <li>
                  <button onClick={showAboutDetailPage} className="text-muted-foreground hover:text-primary transition-colors">
                    集团简介
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('products')} className="text-muted-foreground hover:text-primary transition-colors">
                    酒类产品集锦
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('news')} className="text-muted-foreground hover:text-primary transition-colors">
                    资讯中心
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">友情链接</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">明腾-西部商务网</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">意见反馈</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">联系我们</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">供应商平台</a></li>
              </ul>
            </div>
          </div>
          <Separator className="my-6" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex flex-col md:flex-row gap-4">
              <p>天高投资（控股）集团 版权所有</p>
              <p>蜀ICP备11024379号-3</p>
            </div>
            <div className="flex items-center gap-4">
              <p>Copyright © {new Date().getFullYear()} tiangaogroup.net</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// 主组件
export default function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showAboutDetail, setShowAboutDetail] = useState(false)
  const [showNewsDetail, setShowNewsDetail] = useState(false)
  const [selectedNews, setSelectedNews] = useState<any>(null)

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
    setShowAboutDetail(false)
    setShowNewsDetail(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const showAboutDetailPage = () => {
    setShowAboutDetail(true)
    setShowNewsDetail(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showNewsDetailPage = (news: any) => {
    setSelectedNews(news)
    setShowNewsDetail(true)
    setShowAboutDetail(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const backToHome = () => {
    setShowAboutDetail(false)
    setShowNewsDetail(false)
    setSelectedNews(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return showNewsDetail && selectedNews ? (
    <NewsDetailPage news={selectedNews} backToHome={backToHome} />
  ) : showAboutDetail ? (
    <AboutDetailPage backToHome={backToHome} />
  ) : (
    <HomePage
      activeSection={activeSection}
      scrollToSection={scrollToSection}
      showAboutDetailPage={showAboutDetailPage}
      showNewsDetailPage={showNewsDetailPage}
      mobileMenuOpen={mobileMenuOpen}
      setMobileMenuOpen={setMobileMenuOpen}
    />
  )
}
