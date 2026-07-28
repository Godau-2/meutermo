document.getElementById('gerarBtn').addEventListener('click', async () => {
	  const btn = document.getElementById('gerarBtn');
	    btn.disabled = true;
	      btn.textContent = 'Gerando...';

	          const { PDFDocument, rgb } = PDFLib;
	            const doc = await PDFDocument.create();
	              const page = doc.addPage([595, 842]); // A4

	                  const nomeContratante = document.getElementById('nomeContratante').value;
	                    const nomeContratado = document.getElementById('nomeContratado').value;
	                      const servico = document.getElementById('servico').value;
	                        const valor = document.getElementById('valor').value;
	                          const prazo = document.getElementById('prazo').value;
	                            const condicoes = document.getElementById('condicoes').value;

	                                // Título
	                                  page.drawText('CONTRATO DE PRESTAÇÃO DE SERVIÇOS', {
	                                  	    x: 50, y: 750, size: 18, color: rgb(0, 0, 0.8),
	                                  	      });

	                                  	          // Corpo do contrato
	                                  	            const texto = [
	                                  	            	    `Pelo presente instrumento, ${nomeContratante}, doravante denominado CONTRATANTE,`,
	                                  	            	        `e ${nomeContratado}, denominado CONTRATADO, firmam o seguinte contrato de prestação de serviços:`,
	                                  	            	            ``,
	                                  	            	                `1. Objeto: O CONTRATADO se compromete a realizar o seguinte serviço: ${servico}.`,
	                                  	            	                    `2. Valor: R$ ${valor} (${condicoes}).`,
	                                  	            	                        `3. Prazo: O serviço deverá ser concluído até ${prazo}.`,
	                                  	            	                            ``,
	                                  	            	                                `As partes elegem o foro da comarca de sua cidade para dirimir quaisquer dúvidas.`,
	                                  	            	                                    ``,
	                                  	            	                                        `_________________________                   _________________________`,
	                                  	            	                                            `CONTRATANTE                                   CONTRATADO`,
	                                  	            	                                              ];

	                                  	            	                                                  let y = 700;
	                                  	            	                                                    texto.forEach(linha => {
	                                  	            	                                                    	    if (linha.trim() !== '') {
	                                  	            	                                                    	    	      page.drawText(linha, { x: 50, y, size: 11, color: rgb(0,0,0) });
	                                  	            	                                                    	    	          }
	                                  	            	                                                    	    	              y -= 16;
	                                  	            	                                                    	    	                });

	                                  	            	                                                    	    	                    const pdfBytes = await doc.save();

	                                  	            	                                                    	    	                        // Força o download
	                                  	            	                                                    	    	                          const blob = new Blob([pdfBytes], { type: 'application/pdf' });
	                                  	            	                                                    	    	                            const link = document.createElement('a');
	                                  	            	                                                    	    	                              link.href = URL.createObjectURL(blob);
	                                  	            	                                                    	    	                                link.download = 'contrato.pdf';
	                                  	            	                                                    	    	                                  link.click();

	                                  	            	                                                    	    	                                      btn.disabled = false;
	                                  	            	                                                    	    	                                        btn.textContent = 'Gerar Contrato (PDF)';
	                                  	            	                                                    	    	                                          document.getElementById('mensagem').innerHTML = '✅ Contrato gerado! Verifique sua pasta de downloads.';
	                                  	            	                                                    	    	                                          });
	                                  	            	                                                    	    }
	                                  	            	                                                    })
	                                  	            ]
	                                  })
})
