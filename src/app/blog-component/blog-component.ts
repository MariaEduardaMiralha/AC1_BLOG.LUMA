import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; //capturar e limpar o campo de comentário.

interface Postagem { //Definir o formato de cada propriedade
  Titulo: string;
  Autor: string;
  DataPubli: string;
  Conteudo: string;
  Curtida: number;
  Comentario: string[]; //comentário começa vazio
  NovoComentario?: string; //
  imagem?: string; //
}

@Component({
  selector: 'app-blog-component',
  imports: [FormsModule], //uso do ngmodel
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css'
})

export class BlogComponent { //funções do blog 
  post: Postagem[] = [ //array que armazena os dados de cada publicação
    {
      Titulo: 'Bicicleta',
      Autor: 'Lucas Okano',
      DataPubli: '15 de set. 2025',
      Conteudo: 'Saiba qual modelo de bicicleta escolher :)',
      Curtida: 0, //começa em 0
      Comentario: [],
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlsC9MnGEu21qwUzMuRGRskt_hjpBAP8TOlQ&s'
    },

    {
      Titulo: 'Jogos',
      Autor: 'Maria Miralha',
      DataPubli: '12 de set. 2025',
      Conteudo: 'Venham me assistir jogar!',
      Curtida: 0, //começa em 0
      Comentario: [],
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAlbeJ2pCUD02jHDfvz9bvB1qDC9ugvTRuSQ&s'
    },

    {
      Titulo: 'Torta Holandesa',
      Autor: 'Ana Maria',
      DataPubli: '25 de set. 2025',
      Conteudo: 'Aprenda a fazer a melhor torta holandesa!',
      Curtida: 0, //começa em 0
      Comentario: [],
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA62IKYMIfqwVbrXScllI5lA8_DyfnKWwoFA&s'
    }
  ]
  
  lista: string[] = []; //array para todas as stings criadas

curtir(post: Postagem) { //aumenta o numero de curtidas do post, começo 0
    post.Curtida++;
  }

  comentar(post: Postagem) { //adicionar um comentário em um post específico.
    if (post.NovoComentario && post.NovoComentario.trim() !== '') { //texto digitado e verifica se o campo nao está vazio
      post.Comentario.push(post.NovoComentario); //adiciona o novo comentário no final da lista
      post.NovoComentario = ''; //salvar o comentário, o campo precisa ser limpo.
    }
  }

}
