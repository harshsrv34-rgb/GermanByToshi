'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, GraduationCap, Sparkles, CheckCircle2, Globe } from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-white text-foreground font-sans selection:bg-brand-pink selection:text-brand-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20">
        {/* Soft Background Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-20 w-[400px] h-[400px] bg-brand-pink/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-brand-pink-dark/15 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-light border-brand-pink-dark text-brand-pink-dark text-xs font-black tracking-[0.2em] uppercase mb-10 soft-shadow"
            >
              <Sparkles className="w-4 h-4" />
              Modern German Learning
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter leading-none"
            >
              Deutsch lernen <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-dark via-brand-pink to-brand-pink-dark">
                einfach & mit Spaß
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl mb-14 text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed"
            >
              From Learning Rules to Using German in Real Life.
              Live, interactive online classes designed to help you speak German confidently.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center mb-20"
            >
              <Link href="/register" className="relative group/cta">
                <div className="absolute -inset-1 bg-brand-pink-dark rounded-2xl blur opacity-30 group-hover/cta:opacity-60 transition duration-300"></div>
                <div className="relative bg-brand-black text-white px-12 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl">
                  Start Your Journey <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
              <Link href="#courses" className="glass-light px-12 py-5 rounded-2xl font-black text-lg text-brand-black hover:bg-brand-pink/30 transition-all hover:scale-105 border-brand-pink-dark">
                View Courses
              </Link>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                { label: 'Made Clear', title: 'Grammar', icon: BookOpen, color: 'bg-pink-50' },
                { label: 'A1, A2, B1, B2', title: 'Exams', icon: GraduationCap, color: 'bg-purple-50' },
                { label: 'Real-Life Focus', title: 'Speaking', icon: Globe, color: 'bg-blue-50' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className={`${stat.color} p-8 rounded-3xl border-2 border-white shadow-lg hover:shadow-xl transition-all`}
                >
                  <stat.icon className="w-10 h-10 text-brand-pink-dark mb-4 mx-auto" />
                  <div className="text-3xl font-black mb-2">{stat.title}</div>
                  <div className="text-gray-600 text-sm font-bold uppercase tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Levels Section */}
      <section id="courses" className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">Main Levels</h2>
            <p className="text-gray-500 font-bold text-lg uppercase tracking-widest">Duration, Fee & Access</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { level: 'A1', sub: 'Beginner', dur: '6–8 weeks*', color: 'from-pink-100 to-pink-50' },
              { level: 'A2', sub: 'Elementary', dur: '6–8 weeks*', color: 'from-purple-100 to-purple-50' },
              { level: 'B1', sub: 'Intermediate', dur: '8–10 weeks*', color: 'from-blue-100 to-blue-50' },
              { level: 'B2', sub: 'Upper-Intermediate', dur: '10–12 weeks*', color: 'from-indigo-100 to-indigo-50' }
            ].map((course, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`bg-gradient-to-br ${course.color} p-8 rounded-[2.5rem] border-2 border-white shadow-lg hover:shadow-2xl transition-all duration-300`}
              >
                <div className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6">3 Months Access</div>
                <h3 className="text-4xl font-black mb-2">{course.level}</h3>
                <p className="text-gray-600 text-sm font-bold uppercase tracking-wide mb-6">{course.sub}</p>

                <div className="inline-block bg-white px-4 py-2 rounded-xl text-brand-black font-black text-sm mb-8 shadow-sm">
                  {course.dur}
                </div>

                <Link href="/register" className="block w-full text-center py-4 bg-brand-black text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-lg">
                  Enroll Now
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-400 italic mt-16 font-semibold">*Batch availability: Weekdays / Weekends (Morning & Evening)</p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-7xl font-black text-center mb-20 tracking-tighter">How It Works</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { title: 'Choose Your Level', desc: 'Select from A1-B2 or take our level assessment.' },
              { title: 'Live Classes', desc: 'Interact in real-time, ask questions & practice speaking.' },
              { title: 'Practice Jobs', desc: 'Reinforce learning with grammar drills and conversation tasks.' },
              { title: 'Exam Prep', desc: 'Get regular feedback and personalized tracking info.' },
              { title: 'Go Real', desc: 'Apply skills in workplace and professional scenarios.' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="glass-light p-8 rounded-3xl border-brand-pink-dark text-center group hover:bg-brand-pink/20 transition-all"
              >
                <div className="w-16 h-16 bg-brand-pink rounded-2xl flex items-center justify-center text-2xl font-black text-brand-black mb-6 mx-auto group-hover:scale-110 transition-all shadow-lg">
                  {idx + 1}
                </div>
                <h4 className="text-lg font-black mb-3">{item.title}</h4>
                <p className="text-gray-600 text-sm font-medium leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Policy */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-5xl font-black mb-12 tracking-tighter">Common Queries (FAQ)</h2>
              <div className="space-y-4">
                {[
                  { q: 'Do I need prior knowledge of German?', a: 'No. We offer courses from A1 (Beginner) to B2 (Upper-Intermediate).' },
                  { q: 'How do I attend the classes?', a: 'All classes are 100% online, live sessions + recorded videos accessible during the 3-month period.' },
                  { q: 'Can I take the course at my own pace?', a: 'Yes. Self-paced packages allow you to watch videos anytime and attend weekly live sessions.' },
                  { q: 'Are the courses exam-oriented?', a: 'Absolutely. All courses include exam preparation modules aligned with internationally recognized German exams.' }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 5 }}
                    className="bg-white p-8 rounded-3xl border-2 border-gray-100 hover:border-brand-pink-dark transition-all shadow-sm hover:shadow-lg"
                  >
                    <h4 className="text-lg font-black text-brand-black mb-3">Q: {item.q}</h4>
                    <p className="text-gray-600 font-medium leading-relaxed">A: {item.a}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="glass-light p-10 rounded-[3rem] border-brand-pink-dark sticky top-24 soft-shadow">
                <h3 className="text-3xl font-black mb-8 border-b-2 border-brand-pink pb-6 tracking-tight">Fee & Payment Policy</h3>
                <ul className="space-y-6 mb-10">
                  {['Free Demo Class', 'No Registration Fee', 'Advance Fee Payment', 'Refund within 7 days', 'UPI, Paytm, Cards'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4">
                      <CheckCircle2 className="w-6 h-6 text-brand-pink-dark" />
                      <span className="font-bold text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="block w-full text-center py-5 bg-brand-black text-white rounded-2xl font-black hover:scale-105 transition-all shadow-xl">
                  Book Demo Class
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 text-gray-600 py-20 border-t-2 border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-brand-pink rounded-full flex items-center justify-center border-2 border-brand-pink-dark shadow-lg">
                  <span className="text-brand-black font-serif italic text-2xl font-bold">DbT</span>
                </div>
                <h3 className="text-brand-black font-black text-2xl tracking-tight">Deutschkurs bei Toshi</h3>
              </div>
              <p className="font-medium text-sm leading-relaxed mb-8">Master German language from A1 to B2 with expert teachers. Excellence in education.</p>
            </div>
            <div>
              <h4 className="text-brand-black font-black mb-6 uppercase tracking-widest text-xs">Courses</h4>
              <ul className="space-y-4 font-bold text-sm">
                <li><Link href="/courses" className="hover:text-brand-pink-dark transition">All Courses</Link></li>
                <li><Link href="/courses" className="hover:text-brand-pink-dark transition">A1 - Beginner</Link></li>
                <li><Link href="/courses" className="hover:text-brand-pink-dark transition">B2 - Upper Intermediate</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-brand-black font-black mb-6 uppercase tracking-widest text-xs">Legal</h4>
              <ul className="space-y-4 font-bold text-sm">
                <li><Link href="/privacy" className="hover:text-brand-pink-dark transition">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-brand-pink-dark transition">Terms of Service</Link></li>
                <li><Link href="/refund" className="hover:text-brand-pink-dark transition">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t-2 border-gray-200 text-center">
            <p className="text-sm font-bold">© 2026 Deutschkurs bei Toshi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
