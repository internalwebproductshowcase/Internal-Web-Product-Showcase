document.addEventListener('DOMContentLoaded', () => {
    const questionnaireForm = document.getElementById('questionnaire');
    const evaluationContent = document.getElementById('evaluation-content');
    const copyButton = document.getElementById('copy-button');
    const clearButton = document.getElementById('clear-button');

    console.log('Script iniciado. Elementos carregados:', { questionnaireForm, evaluationContent, copyButton, clearButton });

    const inputs = {
        erpName: document.getElementById('erp-name'),
        marketplaceName: document.getElementById('marketplace-name')
    };

    // Links
    const disclaimerLink = "https://basedeconhecimento.tray.com.br/hc/pt-br/articles/31485148645659-Declara%C3%A7%C3%B5es-de-Limita%C3%A7%C3%B5es-V3-Multi-CD-Beta";
    const apiLink = "https://developers.tray.com.br/#api-de-multicd";
    const m8Link = "https://aplicativos.tray.com.br/aplicativo/erpm8cloud";
    const blingLink = "https://ajuda.bling.com.br/hc/pt-br/articles/30906225013527-Como-trabalhar-com-m%C3%BAltiplos-dep%C3%B3sitos-na-Tray";
    const winthorLink = "https://aplicativos.tray.com.br/aplicativo/omnia-integracao-erp-winthor";

    // ESTRUTURA DE TEXTO REFEITA
    const textBlocks = {
        intro: `Analisando as respostas do formulário e os recursos que a loja vai utilizar, até o momento ela atende aos critérios básicos para utilização do MultiCD. No entanto, é necessário se atentar aos seguintes detalhes sobre a operação:`,
        
        erp: {
            nao: {
                title: 'Gestão de Estoque (Sem ERP)',
                text: `Você pode iniciar sua operação com o MultiCD sem integrar sua loja a um ERP, pois o aplicativo funcionará normalmente. Contudo, é fundamental que toda a operação permaneça sem um ERP até que você escolha uma solução compatível. Conectar um sistema não homologado pode causar falhas graves de estoque e faturamento.`,
                subItems: []
            },
            compativel: {
                title: 'Integração com ERP (Compatível)',
                text: `Sua loja utiliza um ERP que possui integração com nosso aplicativo. Atualmente temos 3 ERPs adequados ao Multi CD que são: 
<a href="${m8Link}" target="_blank">ERP M8 CLOUD (M8 Sistemas)</a>; 
<a href="${blingLink}" target="_blank">Bling</a> e 
<a href="${winthorLink}" target="_blank">Winthor (CM Soluções)</a>`,
                subItems: []
            },
            incompativel: (erpName) => ({
                title: `Integração com ERP (${erpName || 'Não Compatível'})`,
                text: `O ERP ${erpName || 'informado'} precisa ser avaliado pela respectiva empresa. Mesmo que já possuam integração com a Tray, será necessário realizar adequações para o MultiCD. As principais rotinas a serem ajustadas são:`,
                subItems: [
                    `A atualização de estoque, que deve ocorrer individualmente por CD.`,
                    `A importação de pedidos, que precisa reconhecer pedidos divididos (split).`,
                    `A emissão de NFe, que deve consultar a origem de cada envio para usar o CNPJ correto.`,
                    `Recomendamos enviar nossa documentação de APIs para que eles avaliem a implementação: <a href="${apiLink}" target="_blank">Documentação das APIs para integração</a>`
                ]
            })
        },

        etiqueta: {
            compatibilizando: {
                title: 'Emissão de Etiquetas',
                text: `As etiquetas para (Tray Envios, Melhor Envio, Frenet ou Frete Rápido) estão em fase de compatibilização, e ainda não temos uma previsão de quando será concluído.`,
                subItems: []
            },
            outro: {
                title: 'Emissão de Etiquetas (Outro Sistema)',
                text: `É importante entender melhor com o seu sistema terceiro como as etiquetas serão utilizadas, pois pode haver incompatibilidade com alguns sistemas, já que os pedidos podem ter uma origem diferente em diferentes momentos.`,
                subItems: []
            }
        },

        shipping: {
            gateway: {
                title: 'Formas de Envio (Gateways e Integrações)',
                text: `Você precisará validar com sua transportadora se o contrato permite que os objetos sejam postados de endereços diferentes (múltiplos CDs) daquele vinculado ao contrato principal. Algumas transportadoras podem recusar a postagem ou aplicar tarifas divergentes caso a origem do envio seja diferente da cadastrada.`,
                subItems: []
            },
            intl: {
                title: 'Formas de Envio (Frete Internacional)',
                text: `Envios/fretes internacionais não estão 100% compatibilizados com o MultiCD.`,
                subItems: [
                    `Não consegue decidir se os itens devem ser enviados separadamente ou consolidados em um único CD antes do envio.`,
                    `Não calcula corretamente os impostos de importação para pacotes que saem de diferentes origens.`,
                    `Embora algumas cotações possam funcionar, é fundamental que o lojista valide a configuração muito bem antes de colocá-la em produção. Podem ocorrer inconsistências e, caso haja problemas, a plataforma calculará o frete como se não houvesse MultiCD ativo (usando apenas o endereço principal).`
                ]
            },
            drop: {
                title: 'Formas de Envio (Dropshipping)',
                text: `Precisamos entender melhor a intenção de uso do MultiCD em conjunto com o modelo de dropshipping, pois podem existir incompatibilidades. Estamos abertos a entender sua estratégia e validar. 
O Dropshipping Nacional (Operação Triangular), onde fornecedores nacionais emitem nota e fazem o envio, é mais compatível com o MultiCD, permitindo tratar cada fornecedor como um CD.`,
                subItems: []
            }
        },
        
        marketplace: {
            sim: {
                title: 'Vendas via Marketplace',
                text: `Nosso aplicativo possui limitações importantes relacionadas ao marketplace. A baixa de estoque de vendas realizadas em canais externos ocorrerá SEMPRE no CD principal, independentemente de onde o estoque físico esteja. É crucial revisar o documento com todas as limitações para validar se a operação faz sentido para a loja.
<a href="${disclaimerLink}" target="_blank">Disclaimer de Limitações V3 - MultiCD [Beta]</a>`,
                subItems: []
            }
        },

        b2b: {
            sim: {
                title: 'Recursos B2B',
                text: `Alguns aplicativos de B2B (como perfis de cliente e configurações de frete) ainda não estão compatibilizados para o funcionamento em conjunto com o MultiCD. É essencial que nos informem quais dos recursos vocês já utilizam ou planejam utilizar.`,
                subItems: []
            }
        },

        impostos: {
            sim: {
                title: 'Recursos de Impostos',
                text: `O módulo de Impostos avançados da plataforma (com repasse de valores no checkout) ainda não é compatível com o MultiCD. Gostaríamos de entender melhor sua necessidade para avaliar o cenário.`,
                subItems: []
            }
        },

        outro: {
            title: 'Limitações Gerais (Versão Beta)',
            text: `Como o MultiCD ainda está em fase beta, algumas soluções estão sendo adaptadas gradualmente e possuem limitações. É importante revisar o documento com todas as restrições do nosso app para validar se faz sentido prosseguir com a ativação.
<a href="${disclaimerLink}" target="_blank">Disclaimer de Limitações V3 - MultiCD [Beta]</a>`,
            subItems: []
        }
    };

    const generateEvaluation = () => {
        const formData = new FormData(questionnaireForm);
        const data = Object.fromEntries(formData.entries());

        console.log('Dados do formulário coletados:', data);

        let analysisPoints = [];

        // ERP
        if (data.erp) {
            const block = textBlocks.erp[data.erp];
            if (typeof block === 'function') {
                const erpName = inputs.erpName.value.trim();
                analysisPoints.push(block(erpName));
            } else {
                analysisPoints.push(block);
            }
        }

        // Etiqueta
        if (data.etiqueta && data.etiqueta !== 'manual') {
            analysisPoints.push(textBlocks.etiqueta[data.etiqueta]);
        }
        
        // Shipping (Checkbox)
        if (data['shipping-gateway']) {
            analysisPoints.push(textBlocks.shipping.gateway);
        }
        if (data['shipping-intl']) {
            analysisPoints.push(textBlocks.shipping.intl);
        }
        if (data['shipping-drop']) {
            analysisPoints.push(textBlocks.shipping.drop);
        }
        // data['shipping-table'] é ignorado de propósito

        // Marketplace
        if (data.marketplace === 'sim') {
            analysisPoints.push(textBlocks.marketplace.sim);
        }

        // B2B
        if (data.b2b === 'sim') {
            analysisPoints.push(textBlocks.b2b.sim);
        }

        // Impostos
        if (data.impostos === 'sim') {
            analysisPoints.push(textBlocks.impostos.sim);
        }

        // Montar o HTML final
        if (analysisPoints.length > 0) {
            let listItemsHTML = analysisPoints.map(point => {
                let subItemsHTML = '';
                if (point.subItems && point.subItems.length > 0) {
                    subItemsHTML = `<ul>${point.subItems.map(item => `<li>${item}</li>`).join('')}</ul>`;
                }
                // NOVO FORMATO: <li><strong>TÍTULO</strong> - TEXTO... [SUB-LISTA]</li>
                return `<li><strong>${point.title}</strong> - ${point.text}${subItemsHTML}</li>`;
            }).join('');
            
            listItemsHTML += `<li><strong>${textBlocks.outro.title}</strong> - ${textBlocks.outro.text}</li>`;

            evaluationContent.innerHTML = `
                <p class="intro-paragraph">${textBlocks.intro}</p>
                <ul>${listItemsHTML}</ul>
            `;
        } else {
            evaluationContent.innerHTML = `<p class="placeholder">A avaliação da loja aparecerá aqui assim que você começar a responder o questionário.</p>`;
        }

        console.log('HTML da avaliação gerado:', evaluationContent.innerHTML);
    };
    
    const handleInputChange = (event) => {
        console.log(`Input alterado: '${event.target.name}', Valor: '${event.target.value}'`);
        const { name, value, type } = event.target;

        if (type === 'radio' || type === 'checkbox') {
            if (name === 'erp') {
                inputs.erpName.style.display = (value === 'incompativel') ? 'block' : 'none';
            }
            if (name === 'marketplace') {
                inputs.marketplaceName.style.display = value === 'sim' ? 'block' : 'none';
            }
        }
        
        generateEvaluation();
    };

    // FUNÇÃO DE CÓPIA TOTALMENTE REFEITA PARA SUPORTAR RICH TEXT (HTML)
    const copyToClipboard = async () => {
        const introEl = evaluationContent.querySelector('.intro-paragraph');
        const listEl = evaluationContent.querySelector('ul');

        if (!introEl || !listEl) {
            alert('Nenhuma análise para copiar.');
            return;
        }

        // 1. Criar a versão HTML (Rich Text)
        // Isso preserva <strong>, <a>, <ul>, <li>
        const htmlText = introEl.outerHTML + listEl.outerHTML;

        // 2. Criar a versão Texto Plano (Fallback)
        let plainText = introEl.innerText + "\n\n";
        const listItems = evaluationContent.querySelectorAll('li');
        
        listItems.forEach(item => {
            // Clona o item para extrair textos sem misturar
            const contentClone = item.cloneNode(true);
            const titleEl = contentClone.querySelector('strong');
            const subListEl = contentClone.querySelector('ul');
            
            let title = titleEl ? titleEl.innerText : '';
            let mainText = '';
            
            // Remove o título e a sublista para pegar só o texto principal
            if (titleEl) titleEl.remove();
            if (subListEl) subListEl.remove();
            
            mainText = contentClone.innerText.trim(); // Pega o texto que sobrou
            
            // Formata o tópico principal
            plainText += `• ${title} ${mainText}\n`;

            // Formata os sub-tópicos
            if (subListEl) {
                subListEl.querySelectorAll('li').forEach(subItem => {
                    plainText += `    • ${subItem.innerText}\n`;
                });
            }
            plainText += "\n"; // Espaço extra
        });

        console.log("--- Texto Plano (Fallback) --- \n", plainText);
        console.log("--- HTML (Rich Text) --- \n", htmlText);

        // 3. Usar a API ClipboardItem para copiar ambos os formatos
        try {
            const blobHtml = new Blob([htmlText], { type: 'text/html' });
            const blobText = new Blob([plainText], { type: 'text/plain' });
            
            const clipboardItem = new ClipboardItem({
                'text/html': blobHtml,
                'text/plain': blobText
            });

            await navigator.clipboard.write([clipboardItem]);
            
            copyButton.textContent = 'Copiado!';
            console.log('Análise (Rich Text) copiada para a área de transferência.');
            
            setTimeout(() => {
                copyButton.textContent = 'Copiar Análise';
            }, 2000);

        } catch (err) {
            console.error('Erro ao copiar Rich Text: ', err);
            // Fallback para texto plano se a API falhar
            try {
                await navigator.clipboard.writeText(plainText);
                copyButton.textContent = 'Copiado (Texto)!';
                 console.log('Análise (Texto Plano) copiada como fallback.');
                setTimeout(() => {
                    copyButton.textContent = 'Copiar Análise';
                }, 2000);
            } catch (fallbackErr) {
                 console.error('Erro no fallback de cópia: ', fallbackErr);
                 alert('Não foi possível copiar a análise.');
            }
        }
    };

    const clearForm = () => {
        console.log('Limpando formulário...');
        questionnaireForm.reset();
        
        inputs.erpName.style.display = 'none';
        inputs.marketplaceName.style.display = 'none';
        
        generateEvaluation(); 
    };

    // Adiciona os event listeners
    questionnaireForm.addEventListener('change', handleInputChange);
    questionnaireForm.addEventListener('keyup', handleInputChange);
    copyButton.addEventListener('click', copyToClipboard);
    clearButton.addEventListener('click', clearForm);
});