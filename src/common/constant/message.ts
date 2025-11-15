const genrateMessage = (utily: string) => ({
    notFound: `${utily} Not Found`,
    alreadyExits: `${utily} Already Exists `,
    created: `${utily} Created SuccessFuly `,
    updated: `${utily} Updated SuccessFuly `,
    deleted: `${utily} Delted SuccessFuly `
}
)
export const MESSAGE = {
    Category: { ...genrateMessage('Gategort') },
    Brand: { ...genrateMessage('Brand') },
    Product: { ...genrateMessage('Product') },
    // Brand :{ ...genrateMessage('Brand')}
}