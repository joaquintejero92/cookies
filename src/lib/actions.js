'use server'
import { redirect } from "next/navigation";
import { deleteCookie, setCookie } from "@/lib/cookies";
import users from "@/lib/users.json";   // ← Carga JSON directamente

function loadUsers() {
  return users;   // ← Ya no usamos fs, mejor método
}

export async function login(formData) {
  const LOGIN_URL = '/'

  const name = formData.get('name')
  const email = formData.get('email')
  const password = formData.get('key')
  const callbackUrl = formData.get('callbackUrl') || LOGIN_URL

  // Leer usuarios desde JSON
  const usuarios = loadUsers()

  const encontrado = usuarios.find(usuario =>
    usuario.name === name &&
    usuario.email === email &&
    usuario.password === password
  )

  if (!encontrado) return // login incorrecto

  await setCookie('session', { 
    name: encontrado.name, 
    email: encontrado.email 
  })

  redirect(callbackUrl)
}

export async function logout() {
  await deleteCookie('session')
  redirect('/?' + Math.random())
}





