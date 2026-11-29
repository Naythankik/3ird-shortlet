import axios from '../api/axios';

class ApartmentService {
    async getApartments(url) {
        try{
            const { data } = await axios.get(url);
            return data;
        }catch(err){
            throw new Error(err.message);
        }
    }

    async addReview(id, review) {
        const { status, data } = await axios.post(`apartments/${id}/reviews`, review);
        if (status !== 200) {
            throw new Error([data?.message].flat().filter(Boolean).join('. ') || 'Could not save your review');
        }
        return data;
    }

    async getAnApartment(id) {
        try{
            const { data } = await axios.get(`apartments/read/${id}`);
            return data;
        }catch(err){
            throw new Error(err.message);
        }
    }
}

const apartmentService = new ApartmentService();
export default apartmentService;
