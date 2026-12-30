import conf from "../conf/confi";

    const Owner_Id = conf.VITEOWNERID;

    export default function isOwner(user) {
        if(!user|| !Owner_Id) return false;
        return user.$id === Owner_Id;
    }