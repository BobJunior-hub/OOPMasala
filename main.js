class Bus{
    constructor(id,route,seats,reservedSeats){
        this.id = id;
        this.route = route;
        this.seats = seats;
        this.reservedSeats = reservedSeats;
    }

    getDetails(){
        return `Bus Id = ${this.id} ; Bus route = ${this.route};
         Bus Seats = ${this.seats}; Bus reservedSeats = ${this.reservedSeats}`; 
    }

    reserveSeat(){
        if(this.reservedSeats<this.seats){
            this.reservedSeats+=1;
            console.log(`O'rin band qilindi.Band qilingan o'rinlar soni ${this.reservedSeats}`);    
        }else{
            console.log("Barcha o'rinlar band qilingan")
        }
    }

    cancelReservation(){
        if(this.reservedSeats>0){
            this.reservedSeats-=1;
            console.log(`Band bekor qilindi. Band qilingan o'rinlar soni ${this.reservedSeats}`);
        }else{
            console.log("Band qilingan o'rinlar yoq")
        }
    }

}

const Bus1 = new Bus("003","Van" , "30", "4");
const Bus2 = new Bus("004","Van" , "40", "");
const Bus3 = new Bus("005","Van" , "50", "");
const Bus4 = new Bus("006","Van" , "60", "");


console.log(Bus1.getDetails());
Bus1.reserveSeat();
Bus1.cancelReservation();


/////////////////////////////
////////////////////////////


class BusSystem{
    constructor(buses = []){
        this.buses=buses;
    }

    addBus(Bus){
        this.buses.push(Bus)
        console.log("Yang Avtobus qo'shildi");
    }

    listBuses(){
        console.log("Avtobus Ro'yxati");
        this.buses.forEach(bus=>
            {console.log(bus.getDetails());
                
            })
    };

    searchByRoute(route) {
        const result = this.buses.filter(bus => bus.route.toLowerCase().includes(route.toLowerCase()));
        if (result.length > 0) {
            console.log("Mos avtobuslar:");result.forEach(bus => console.log(bus.getDetails()));
        } else {console.log("Hech qanday avtobus topilmadi.");}}

}

const busSystem = new BusSystem();
busSystem.addBus(Bus1);
busSystem.addBus(Bus2);
busSystem.addBus(Bus3);
busSystem.addBus(Bus4);

