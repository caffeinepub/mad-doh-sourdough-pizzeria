actor {
  type Restaurant = {
    name : Text;
    tagline : Text;
    address : Text;
    phone : Text;
    hours : Text;
  };

  let restaurant : Restaurant = {
    name = "Demo Restaurant";
    tagline = "Fresh food, fast service";
    address = "123 Demo St., Demo City";
    phone = "555-555-5555";
    hours = "Mon-Sat: 11am-10pm";
  };

  public query ({ caller }) func getRestaurant() : async Restaurant {
    restaurant;
  };
};
