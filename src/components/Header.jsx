import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu, Search, X } from 'lucide-react'
import { navLinks } from '../data.js'

const linkCls = (to) => ({ isActive }) =>
  `relative text-[14px] leading-[22px] ${isActive ? (to !== '/' ? 'font-semibold underline underline-offset-4' : 'font-semibold after:absolute after:left-0 after:right-0 after:-bottom-[5px] after:h-[2px] after:bg-gold') : ''}`

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="relative z-20 bg-white">
      <div className="page relative flex h-[73px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="" className="h-[66px] w-[66px]" />
          <span className="font-serif text-[21px] uppercase leading-none">Mohavi Group</span>
        </Link>

        <nav className="absolute left-[434px] hidden items-center gap-[38.5px] lg:flex" aria-label="Main">
          {navLinks.map((l) => (<NavLink key={l.to} to={l.to} end className={linkCls(l.to)}>{l.label}</NavLink>))}
        </nav>

        <div className="hidden items-center gap-[37px] lg:flex">
          <button aria-label="Search"><Search size={20} strokeWidth={1.5} /></button>
          <Link to="/contact" className="btn h-[42px] w-[151px] justify-center gap-[2px] text-[15px]!">Get in Touch <ArrowRight size={20} strokeWidth={1.5} /></Link>
        </div>

        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="page flex flex-col gap-4 pb-6 lg:hidden" aria-label="Mobile">
          {navLinks.map((l) => (<NavLink key={l.to} to={l.to} end className={linkCls(l.to)} onClick={() => setOpen(false)}>{l.label}</NavLink>))}
        </nav>
      )}
    </header>
  )
}
