document.getElementById("btnCalcular").addEventListener("click",function(){
                const ano=Number(getElementById("ano").value);
                const resultado= Number(document.getElementById("resultado ").value);

                const anoNascimento=Number(ano.value);
                const anoAtual=new Date().getFullYear();

                if(anoNascimento<=0 || anoNascimento > anoAtual || anoNascimento<1900 ){
                    resultado.textContent="Por favor ,insira um ano valido.";
                    resultado.style.color="#ff6b6b";

                }
                else{
                    const idade=anoAtual-ano;
                    const resultado=anoNascimento+idade;
                    resultado.textContent="Você tem  "+ idade +" ano .";
                    resultado.style.color="#76ff7a";
                }