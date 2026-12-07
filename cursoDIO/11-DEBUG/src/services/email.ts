async function getBaseEmail(senderName: string): Promise<string> {
    let base = await getHeaderText();
    
    //break point na proximaa linha, lee nao concatena pois esta sem o =
    base + `Olá ${senderName}, gostaria de me inscrever para uma vaga`;
    base += "\n estou deixando o meu curriculo";

    return base;
}

async function getHeaderText (): Promise<string> {
    return "EMAIL PARA VOCE";
}

export {
    getBaseEmail
};